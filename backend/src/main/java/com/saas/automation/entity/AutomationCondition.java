package com.saas.automation.entity;

import com.saas.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "automation_conditions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AutomationCondition extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "automation_id", nullable = false)
    private Automation automation;

    @Column(nullable = false)
    private String field;

    @Column(nullable = false)
    private String operator; // equals, not_equals, greater_than, less_than, contains

    @Column(nullable = false)
    private String value;
}
