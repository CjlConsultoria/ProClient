package com.saas.crm.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class DealRequest {

    @NotBlank
    private String title;

    private BigDecimal value;

    private UUID leadId;

    private UUID pipelineStageId;
}
