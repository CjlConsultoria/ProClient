package com.saas.messaging.service;

import com.saas.messaging.entity.Message;
import com.saas.messaging.entity.MessageTemplate;
import com.saas.messaging.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class WhatsAppService {

    private final MessageRepository messageRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${whatsapp.api-url}")
    private String apiUrl;

    @Value("${whatsapp.phone-number-id}")
    private String phoneNumberId;

    @Value("${whatsapp.access-token}")
    private String accessToken;

    public void sendMessage(UUID tenantId, String to, String text) {
        Message message = Message.builder()
                .channel(MessageTemplate.Channel.WHATSAPP)
                .recipient(to)
                .content(text)
                .status(Message.MessageStatus.PENDING)
                .build();
        message.setTenantId(tenantId);

        try {
            String url = apiUrl + "/" + phoneNumberId + "/messages";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(accessToken);

            Map<String, Object> body = Map.of(
                    "messaging_product", "whatsapp",
                    "to", to,
                    "type", "text",
                    "text", Map.of("body", text)
            );

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                message.setStatus(Message.MessageStatus.SENT);
                message.setSentAt(LocalDateTime.now());

                // Extract message ID from response
                Map<String, Object> responseBody = response.getBody();
                if (responseBody != null && responseBody.containsKey("messages")) {
                    var messages = (java.util.List<Map<String, Object>>) responseBody.get("messages");
                    if (!messages.isEmpty()) {
                        message.setExternalId((String) messages.get(0).get("id"));
                    }
                }
            } else {
                message.setStatus(Message.MessageStatus.FAILED);
                message.setErrorMessage("HTTP " + response.getStatusCode());
            }
        } catch (Exception e) {
            log.error("WhatsApp send error: {}", e.getMessage());
            message.setStatus(Message.MessageStatus.FAILED);
            message.setErrorMessage(e.getMessage());
        }

        messageRepository.save(message);
    }

    public String resolveTemplate(String templateContent, Map<String, String> variables) {
        String resolved = templateContent;
        for (Map.Entry<String, String> entry : variables.entrySet()) {
            resolved = resolved.replace("{{" + entry.getKey() + "}}", entry.getValue());
        }
        return resolved;
    }
}
