package com.saas.messaging.dto;

import com.saas.messaging.entity.Message;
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
public class MessageResponse {

    private UUID id;
    private String channel;
    private String recipient;
    private String content;
    private String status;
    private LocalDateTime sentAt;
    private LocalDateTime deliveredAt;
    private LocalDateTime readAt;
    private String errorMessage;
    private LocalDateTime createdAt;

    public static MessageResponse from(Message message) {
        return MessageResponse.builder()
                .id(message.getId())
                .channel(message.getChannel().name())
                .recipient(message.getRecipient())
                .content(message.getContent())
                .status(message.getStatus().name())
                .sentAt(message.getSentAt())
                .deliveredAt(message.getDeliveredAt())
                .readAt(message.getReadAt())
                .errorMessage(message.getErrorMessage())
                .createdAt(message.getCreatedAt())
                .build();
    }
}
