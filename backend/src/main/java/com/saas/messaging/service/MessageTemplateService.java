package com.saas.messaging.service;

import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.messaging.dto.MessageTemplateRequest;
import com.saas.messaging.dto.MessageTemplateResponse;
import com.saas.messaging.entity.MessageTemplate;
import com.saas.messaging.repository.MessageTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MessageTemplateService {

    private final MessageTemplateRepository templateRepository;

    public List<MessageTemplateResponse> getTemplates() {
        UUID tenantId = TenantContext.getTenantId();
        return templateRepository.findByTenantId(tenantId).stream()
                .map(MessageTemplateResponse::from)
                .toList();
    }

    public List<MessageTemplateResponse> getTemplatesByChannel(String channel) {
        UUID tenantId = TenantContext.getTenantId();
        MessageTemplate.Channel ch = MessageTemplate.Channel.valueOf(channel.toUpperCase());
        return templateRepository.findByTenantIdAndChannel(tenantId, ch).stream()
                .map(MessageTemplateResponse::from)
                .toList();
    }

    @Transactional
    public MessageTemplateResponse createTemplate(MessageTemplateRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        MessageTemplate template = new MessageTemplate();
        template.setTenantId(tenantId);
        template.setName(request.getName());
        template.setChannel(request.getChannel());
        template.setContent(request.getContent());
        template.setVariables(request.getVariables());

        template = templateRepository.save(template);
        return MessageTemplateResponse.from(template);
    }

    @Transactional
    public MessageTemplateResponse updateTemplate(UUID templateId, MessageTemplateRequest request) {
        MessageTemplate template = templateRepository.findById(templateId)
                .orElseThrow(() -> new BusinessException("Template not found", HttpStatus.NOT_FOUND));

        template.setName(request.getName());
        template.setChannel(request.getChannel());
        template.setContent(request.getContent());
        template.setVariables(request.getVariables());

        template = templateRepository.save(template);
        return MessageTemplateResponse.from(template);
    }

    @Transactional
    public void deleteTemplate(UUID templateId) {
        templateRepository.deleteById(templateId);
    }
}
