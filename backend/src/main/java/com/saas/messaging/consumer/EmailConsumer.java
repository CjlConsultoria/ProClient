package com.saas.messaging.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.saas.config.RabbitConfig;
import com.saas.messaging.service.EmailService;
import com.saas.messaging.service.WhatsAppService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.stereotype.Component;

import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
@ConditionalOnBean(ConnectionFactory.class)
public class EmailConsumer {

    private final EmailService emailService;
    private final WhatsAppService whatsAppService; // for template resolution
    private final ObjectMapper objectMapper;

    @RabbitListener(queues = RabbitConfig.EMAIL_QUEUE)
    public void handleEmailMessage(Map<String, Object> message) {
        try {
            String config = (String) message.get("config");
            Map<String, String> eventData = (Map<String, String>) message.get("eventData");

            Map<String, String> actionConfig = objectMapper.readValue(config, Map.class);
            String to = actionConfig.getOrDefault("to", "");
            String subject = actionConfig.getOrDefault("subject", "Notification");
            String body = actionConfig.getOrDefault("body", "");

            // Resolve template variables
            String resolvedBody = whatsAppService.resolveTemplate(body, eventData);

            if (to.startsWith("{{") && to.endsWith("}}")) {
                String varName = to.substring(2, to.length() - 2);
                to = eventData.getOrDefault(varName, to);
            }

            emailService.sendEmail(to, subject, resolvedBody);

            log.info("Email message processed");
        } catch (Exception e) {
            log.error("Error processing email message: {}", e.getMessage());
        }
    }
}
