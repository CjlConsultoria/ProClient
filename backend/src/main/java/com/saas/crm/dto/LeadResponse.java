package com.saas.crm.dto;

import com.saas.crm.entity.Lead;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LeadResponse {

    private UUID id;
    private String name;
    private String email;
    private String phone;
    private String source;
    private int score;
    private String status;
    private UUID pipelineStageId;
    private UUID assignedTo;
    private String notes;
    private LocalDateTime createdAt;

    public static LeadResponse from(Lead lead) {
        return LeadResponse.builder()
                .id(lead.getId())
                .name(lead.getName())
                .email(lead.getEmail())
                .phone(lead.getPhone())
                .source(lead.getSource())
                .score(lead.getScore())
                .status(lead.getStatus().name())
                .pipelineStageId(lead.getPipelineStage() != null ? lead.getPipelineStage().getId() : null)
                .assignedTo(lead.getAssignedTo())
                .notes(lead.getNotes())
                .createdAt(lead.getCreatedAt())
                .build();
    }
}
