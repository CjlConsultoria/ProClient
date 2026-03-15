package com.saas.billing.controller;

import com.saas.billing.dto.*;
import com.saas.billing.service.BillingService;
import com.saas.common.dto.ApiResponse;
import com.saas.config.security.CurrentUser;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/billing")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    @GetMapping("/plans")
    public ResponseEntity<ApiResponse<List<PlanResponse>>> getPlans() {
        return ResponseEntity.ok(ApiResponse.ok(billingService.getPlans()));
    }

    @PostMapping("/checkout")
    public ResponseEntity<ApiResponse<CheckoutResponse>> checkout(
            @Valid @RequestBody CheckoutRequest request,
            @CurrentUser UUID userId) {
        CheckoutResponse response = billingService.checkout(request, userId);
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @GetMapping("/subscription/{companyId}")
    public ResponseEntity<ApiResponse<SubscriptionResponse>> getSubscription(
            @PathVariable UUID companyId) {
        return ResponseEntity.ok(ApiResponse.ok(billingService.getSubscription(companyId)));
    }

    @PostMapping("/subscription/{companyId}/cancel")
    public ResponseEntity<ApiResponse<Void>> cancelSubscription(@PathVariable UUID companyId) {
        billingService.cancelSubscription(companyId);
        return ResponseEntity.ok(ApiResponse.ok("Subscription cancelled", null));
    }
}
