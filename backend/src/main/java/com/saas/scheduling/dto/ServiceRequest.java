package com.saas.scheduling.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ServiceRequest {

    @NotBlank
    private String name;

    private String description;

    private int durationMinutes;

    private BigDecimal price;

    private boolean active = true;
}
