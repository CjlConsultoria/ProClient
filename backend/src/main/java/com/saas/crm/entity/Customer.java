package com.saas.crm.entity;

import com.saas.common.entity.TenantAwareEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "customers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer extends TenantAwareEntity {

    @Column(nullable = false)
    private String name;

    private String email;

    private String phone;

    private String notes;

    @Column(name = "custom_fields", columnDefinition = "jsonb")
    private String customFields;
}
