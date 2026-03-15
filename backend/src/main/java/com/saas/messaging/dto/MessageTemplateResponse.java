package com.saas.messaging.dto;

import com.saas.messaging.entity.MessageTemplate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessageTemplateResponse {

    private UUID id;
    private String name;
    private String channel;
    private String content;
    private String variables;
    private LocalDateTime createdAt;

    public static MessageTemplateResponse from(MessageTemplate template) {
        return MessageTemplateResponse.builder()
                .id(template.getId())
                .name(template.getName())
                .channel(template.getChannel().name())
                .content(template.getContent())
                .variables(template.getVariables())
                .createdAt(template.getCreatedAt())
                .build();
    }
}
