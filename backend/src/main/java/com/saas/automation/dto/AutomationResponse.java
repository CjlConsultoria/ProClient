package com.saas.automation.dto;

import com.saas.automation.entity.Automation;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AutomationResponse {

    private UUID id;
    private String name;
    private String description;
    private boolean active;
    private List<TriggerResponse> triggers;
    private List<ConditionResponse> conditions;
    private List<ActionResponse> actions;
    private LocalDateTime createdAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TriggerResponse {
        private UUID id;
        private String eventType;
        private String config;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ConditionResponse {
        private UUID id;
        private String field;
        private String operator;
        private String value;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ActionResponse {
        private UUID id;
        private String actionType;
        private String config;
        private int sortOrder;
    }

    public static AutomationResponse from(Automation a) {
        return AutomationResponse.builder()
                .id(a.getId())
                .name(a.getName())
                .description(a.getDescription())
                .active(a.isActive())
                .triggers(a.getTriggers().stream()
                        .map(t -> TriggerResponse.builder()
                                .id(t.getId())
                                .eventType(t.getEventType())
                                .config(t.getConfig())
                                .build())
                        .toList())
                .conditions(a.getConditions().stream()
                        .map(c -> ConditionResponse.builder()
                                .id(c.getId())
                                .field(c.getField())
                                .operator(c.getOperator())
                                .value(c.getValue())
                                .build())
                        .toList())
                .actions(a.getActions().stream()
                        .map(ac -> ActionResponse.builder()
                                .id(ac.getId())
                                .actionType(ac.getActionType())
                                .config(ac.getConfig())
                                .sortOrder(ac.getSortOrder())
                                .build())
                        .toList())
                .createdAt(a.getCreatedAt())
                .build();
    }
}
