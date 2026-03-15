package com.saas.automation.entity;

import com.saas.common.entity.TenantAwareEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "automations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Automation extends TenantAwareEntity {

    @Column(nullable = false)
    private String name;

    private String description;

    @Builder.Default
    private boolean active = true;

    @Column(name = "created_by")
    private UUID createdBy;

    @OneToMany(mappedBy = "automation", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<AutomationTrigger> triggers = new ArrayList<>();

    @OneToMany(mappedBy = "automation", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<AutomationCondition> conditions = new ArrayList<>();

    @OneToMany(mappedBy = "automation", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    @Builder.Default
    private List<AutomationAction> actions = new ArrayList<>();
}
