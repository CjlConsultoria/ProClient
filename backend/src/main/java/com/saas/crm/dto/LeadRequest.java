package com.saas.crm.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.UUID;

@Data
public class LeadRequest {

    @NotBlank
    private String name;

    private String email;

    private String phone;

    private String source;

    private int score;

    private UUID pipelineStageId;

    private UUID assignedTo;

    private String notes;
}
