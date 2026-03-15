package com.saas.scheduling.dto;

import com.saas.scheduling.entity.Appointment;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentResponse {

    private UUID id;
    private UUID customerId;
    private String customerName;
    private UUID serviceId;
    private String serviceName;
    private UUID userId;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private String status;
    private String notes;
    private LocalDateTime createdAt;

    public static AppointmentResponse from(Appointment apt) {
        return AppointmentResponse.builder()
                .id(apt.getId())
                .customerId(apt.getCustomer() != null ? apt.getCustomer().getId() : null)
                .customerName(apt.getCustomer() != null ? apt.getCustomer().getName() : null)
                .serviceId(apt.getService() != null ? apt.getService().getId() : null)
                .serviceName(apt.getService() != null ? apt.getService().getName() : null)
                .userId(apt.getUserId())
                .startAt(apt.getStartAt())
                .endAt(apt.getEndAt())
                .status(apt.getStatus().name())
                .notes(apt.getNotes())
                .createdAt(apt.getCreatedAt())
                .build();
    }
}
