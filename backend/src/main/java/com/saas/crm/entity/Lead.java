package com.saas.crm.entity;

import com.saas.common.entity.TenantAwareEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "leads")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lead extends TenantAwareEntity {

    @Column(nullable = false)
    private String name;

    private String email;

    private String phone;

    private String source;

    @Builder.Default
    private int score = 0;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private LeadStatus status = LeadStatus.NEW;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pipeline_stage_id")
    private PipelineStage pipelineStage;

    @Column(name = "assigned_to")
    private UUID assignedTo;

    private String notes;

    @Column(name = "custom_fields", columnDefinition = "jsonb")
    private String customFields;

    public enum LeadStatus {
        NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
    }
}
