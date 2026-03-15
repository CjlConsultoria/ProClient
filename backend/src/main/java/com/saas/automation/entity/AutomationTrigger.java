package com.saas.automation.entity;

import com.saas.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "automation_triggers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AutomationTrigger extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "automation_id", nullable = false)
    private Automation automation;

    @Column(name = "event_type", nullable = false)
    private String eventType; // lead.created, appointment.created, deal.won, etc.

    @Column(name = "config", columnDefinition = "jsonb")
    private String config;
}
