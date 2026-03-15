package com.saas.scheduling.dto;

import com.saas.scheduling.entity.Availability;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AvailabilityResponse {

    private UUID id;
    private UUID userId;
    private int dayOfWeek;
    private LocalTime startTime;
    private LocalTime endTime;

    public static AvailabilityResponse from(Availability entity) {
        return AvailabilityResponse.builder()
                .id(entity.getId())
                .userId(entity.getUserId())
                .dayOfWeek(entity.getDayOfWeek())
                .startTime(entity.getStartTime())
                .endTime(entity.getEndTime())
                .build();
    }
}
