package com.saas.crm.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class PipelineRequest {

    @NotBlank
    private String name;

    private boolean isDefault;

    private List<StageRequest> stages;

    @Data
    public static class StageRequest {
        @NotBlank
        private String name;
        private int sortOrder;
        private String color;
    }
}
