package com.saas.automation.entity;

import com.saas.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "automation_actions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AutomationAction extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "automation_id", nullable = false)
    private Automation automation;

    @Column(name = "action_type", nullable = false)
    private String actionType; // send_whatsapp, send_email, create_task, update_lead, etc.

    @Column(name = "config", columnDefinition = "jsonb")
    private String config;

    @Column(name = "sort_order")
    @Builder.Default
    private int sortOrder = 0;
}
