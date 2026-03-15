package com.saas.messaging.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.saas.config.RabbitConfig;
import com.saas.messaging.service.WhatsAppService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
@ConditionalOnBean(ConnectionFactory.class)
public class WhatsAppConsumer {

    private final WhatsAppService whatsAppService;
    private final ObjectMapper objectMapper;

    @RabbitListener(queues = RabbitConfig.WHATSAPP_QUEUE)
    public void handleWhatsAppMessage(Map<String, Object> message) {
        try {
            String tenantId = (String) message.get("tenantId");
            String config = (String) message.get("config");
            Map<String, String> eventData = (Map<String, String>) message.get("eventData");

            // Parse action config
            Map<String, String> actionConfig = objectMapper.readValue(config, Map.class);
            String to = actionConfig.getOrDefault("to", "");
            String templateText = actionConfig.getOrDefault("message", "");

            // Resolve template variables
            String resolvedMessage = whatsAppService.resolveTemplate(templateText, eventData);

            // Use phone from event data if 'to' references a variable
            if (to.startsWith("{{") && to.endsWith("}}")) {
                String varName = to.substring(2, to.length() - 2);
                to = eventData.getOrDefault(varName, to);
            }

            whatsAppService.sendMessage(UUID.fromString(tenantId), to, resolvedMessage);

            log.info("WhatsApp message processed for tenant: {}", tenantId);
        } catch (Exception e) {
            log.error("Error processing WhatsApp message: {}", e.getMessage());
        }
    }
}
