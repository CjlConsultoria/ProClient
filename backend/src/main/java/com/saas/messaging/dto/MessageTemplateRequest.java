package com.saas.messaging.dto;

import com.saas.messaging.entity.MessageTemplate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MessageTemplateRequest {

    @NotBlank
    private String name;

    @NotNull
    private MessageTemplate.Channel channel;

    @NotBlank
    private String content;

    private String variables;
}
