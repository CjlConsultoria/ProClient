package com.saas.billing.entity;

import com.saas.common.entity.BaseEntity;
import com.saas.tenant.entity.Company;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "subscriptions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Subscription extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "plan_id", nullable = false)
    private Plan plan;

    @Column(nullable = false)
    @Builder.Default
    private String gateway = "STRIPE";

    @Column(name = "gateway_subscription_id")
    private String gatewaySubscriptionId;

    @Column(name = "gateway_customer_id")
    private String gatewayCustomerId;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private SubscriptionStatus status = SubscriptionStatus.PENDING;

    @Column(name = "current_period_start")
    private LocalDateTime currentPeriodStart;

    @Column(name = "current_period_end")
    private LocalDateTime currentPeriodEnd;

    @Column(name = "cancelled_at")
    private LocalDateTime cancelledAt;

    public enum SubscriptionStatus {
        PENDING, ACTIVE, PAST_DUE, CANCELLED, SUSPENDED
    }
}
