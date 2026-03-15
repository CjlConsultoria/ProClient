package com.saas.automation.controller;

import com.saas.automation.dto.AutomationRequest;
import com.saas.automation.dto.AutomationResponse;
import com.saas.automation.service.AutomationService;
import com.saas.common.dto.ApiResponse;
import com.saas.config.security.CurrentUser;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/automations")
@RequiredArgsConstructor
public class AutomationController {

    private final AutomationService automationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<AutomationResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(automationService.getAutomations()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AutomationResponse>> get(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(automationService.getAutomation(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AutomationResponse>> create(
            @Valid @RequestBody AutomationRequest request,
            @CurrentUser UUID userId) {
        AutomationResponse response = automationService.createAutomation(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ApiResponse<AutomationResponse>> toggle(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(automationService.toggleAutomation(id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        automationService.deleteAutomation(id);
        return ResponseEntity.noContent().build();
    }
}
