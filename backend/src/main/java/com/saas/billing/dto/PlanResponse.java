package com.saas.billing.dto;

import com.saas.billing.entity.Plan;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlanResponse {

    private UUID id;
    private String name;
    private String slug;
    private BigDecimal price;
    private String currency;
    private String billingInterval;
    private String features;
    private String limitsConfig;

    public static PlanResponse from(Plan plan) {
        return PlanResponse.builder()
                .id(plan.getId())
                .name(plan.getName())
                .slug(plan.getSlug())
                .price(plan.getPrice())
                .currency(plan.getCurrency())
                .billingInterval(plan.getBillingInterval())
                .features(plan.getFeatures())
                .limitsConfig(plan.getLimitsConfig())
                .build();
    }
}
