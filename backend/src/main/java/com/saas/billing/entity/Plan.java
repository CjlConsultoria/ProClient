package com.saas.billing.entity;

import com.saas.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "plans")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Plan extends BaseEntity {

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    @Builder.Default
    private String currency = "BRL";

    @Column(name = "billing_interval", nullable = false)
    @Builder.Default
    private String billingInterval = "MONTHLY";

    @Column(name = "features", columnDefinition = "jsonb")
    private String features;

    @Column(name = "limits_config", columnDefinition = "jsonb")
    private String limitsConfig;

    @Builder.Default
    private boolean active = true;

    @Column(name = "sort_order")
    @Builder.Default
    private int sortOrder = 0;
}
