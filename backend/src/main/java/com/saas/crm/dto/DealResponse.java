package com.saas.crm.dto;

import com.saas.crm.entity.Deal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DealResponse {

    private UUID id;
    private String title;
    private BigDecimal value;
    private String status;
    private UUID leadId;
    private String leadName;
    private UUID pipelineStageId;
    private String pipelineStageName;
    private LocalDateTime closedAt;
    private LocalDateTime createdAt;

    public static DealResponse from(Deal deal) {
        return DealResponse.builder()
                .id(deal.getId())
                .title(deal.getTitle())
                .value(deal.getValue())
                .status(deal.getStatus().name())
                .leadId(deal.getLead() != null ? deal.getLead().getId() : null)
                .leadName(deal.getLead() != null ? deal.getLead().getName() : null)
                .pipelineStageId(deal.getPipelineStage() != null ? deal.getPipelineStage().getId() : null)
                .pipelineStageName(deal.getPipelineStage() != null ? deal.getPipelineStage().getName() : null)
                .closedAt(deal.getClosedAt())
                .createdAt(deal.getCreatedAt())
                .build();
    }
}
