package com.saas.automation.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class AutomationRequest {

    @NotBlank
    private String name;

    private String description;

    private boolean active = true;

    private List<TriggerDto> triggers;

    private List<ConditionDto> conditions;

    private List<ActionDto> actions;

    @Data
    public static class TriggerDto {
        private String eventType;
        private String config;
    }

    @Data
    public static class ConditionDto {
        private String field;
        private String operator;
        private String value;
    }

    @Data
    public static class ActionDto {
        private String actionType;
        private String config;
        private int sortOrder;
    }
}
