package com.saas.crm.dto;

import com.saas.crm.entity.Pipeline;
import com.saas.crm.entity.PipelineStage;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PipelineResponse {

    private UUID id;
    private String name;
    private boolean isDefault;
    private List<StageResponse> stages;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StageResponse {
        private UUID id;
        private String name;
        private int sortOrder;
        private String color;
    }

    public static PipelineResponse from(Pipeline pipeline) {
        List<StageResponse> stageResponses = pipeline.getStages() != null
                ? pipeline.getStages().stream()
                    .map(s -> StageResponse.builder()
                            .id(s.getId())
                            .name(s.getName())
                            .sortOrder(s.getSortOrder())
                            .color(s.getColor())
                            .build())
                    .toList()
                : List.of();

        return PipelineResponse.builder()
                .id(pipeline.getId())
                .name(pipeline.getName())
                .isDefault(pipeline.isDefault())
                .stages(stageResponses)
                .build();
    }
}
