package com.saas.scheduling.dto;

import lombok.Data;

import java.time.LocalTime;
import java.util.UUID;

@Data
public class AvailabilityRequest {

    private UUID userId;

    private int dayOfWeek;

    private LocalTime startTime;

    private LocalTime endTime;
}
