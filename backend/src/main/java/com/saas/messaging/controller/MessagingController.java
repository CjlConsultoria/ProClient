package com.saas.messaging.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.common.dto.PageResponse;
import com.saas.common.util.TenantContext;
import com.saas.messaging.dto.MessageResponse;
import com.saas.messaging.dto.MessageTemplateRequest;
import com.saas.messaging.dto.MessageTemplateResponse;
import com.saas.messaging.entity.Message;
import com.saas.messaging.repository.MessageRepository;
import com.saas.messaging.service.MessageTemplateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/messaging")
@RequiredArgsConstructor
public class MessagingController {

    private final MessageTemplateService templateService;
    private final MessageRepository messageRepository;

    // Templates
    @GetMapping("/templates")
    public ResponseEntity<ApiResponse<List<MessageTemplateResponse>>> listTemplates() {
        return ResponseEntity.ok(ApiResponse.ok(templateService.getTemplates()));
    }

    @GetMapping("/templates/channel/{channel}")
    public ResponseEntity<ApiResponse<List<MessageTemplateResponse>>> listByChannel(@PathVariable String channel) {
        return ResponseEntity.ok(ApiResponse.ok(templateService.getTemplatesByChannel(channel)));
    }

    @PostMapping("/templates")
    public ResponseEntity<ApiResponse<MessageTemplateResponse>> createTemplate(
            @Valid @RequestBody MessageTemplateRequest request) {
        MessageTemplateResponse response = templateService.createTemplate(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PutMapping("/templates/{id}")
    public ResponseEntity<ApiResponse<MessageTemplateResponse>> updateTemplate(
            @PathVariable UUID id,
            @Valid @RequestBody MessageTemplateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(templateService.updateTemplate(id, request)));
    }

    @DeleteMapping("/templates/{id}")
    public ResponseEntity<Void> deleteTemplate(@PathVariable UUID id) {
        templateService.deleteTemplate(id);
        return ResponseEntity.noContent().build();
    }

    // Messages (history)
    @GetMapping("/messages")
    public ResponseEntity<ApiResponse<PageResponse<MessageResponse>>> listMessages(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        Page<MessageResponse> page = messageRepository.findByTenantId(tenantId, pageable)
                .map(MessageResponse::from);
        return ResponseEntity.ok(ApiResponse.ok(PageResponse.from(page)));
    }
}
