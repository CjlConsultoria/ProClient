package com.saas.scheduling.service;

import com.saas.common.dto.PageResponse;
import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.crm.entity.Customer;
import com.saas.crm.repository.CustomerRepository;
import com.saas.scheduling.dto.AppointmentRequest;
import com.saas.scheduling.dto.AppointmentResponse;
import com.saas.scheduling.entity.Appointment;
import com.saas.scheduling.entity.ServiceEntity;
import com.saas.scheduling.repository.AppointmentRepository;
import com.saas.scheduling.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final ServiceRepository serviceRepository;
    private final CustomerRepository customerRepository;
    private final ApplicationEventPublisher eventPublisher;

    public PageResponse<AppointmentResponse> getAppointments(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        Page<AppointmentResponse> page = appointmentRepository.findByTenantId(tenantId, pageable)
                .map(AppointmentResponse::from);
        return PageResponse.from(page);
    }

    public List<AppointmentResponse> getAppointmentsByDateRange(LocalDateTime start, LocalDateTime end) {
        UUID tenantId = TenantContext.getTenantId();
        return appointmentRepository.findByTenantIdAndDateRange(tenantId, start, end).stream()
                .map(AppointmentResponse::from)
                .toList();
    }

    @Transactional
    public AppointmentResponse createAppointment(AppointmentRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new BusinessException("Customer not found", HttpStatus.NOT_FOUND));

        ServiceEntity service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new BusinessException("Service not found", HttpStatus.NOT_FOUND));

        LocalDateTime endAt = request.getStartAt().plusMinutes(service.getDurationMinutes());

        Appointment appointment = Appointment.builder()
                .customer(customer)
                .service(service)
                .userId(request.getUserId())
                .startAt(request.getStartAt())
                .endAt(endAt)
                .notes(request.getNotes())
                .build();
        appointment.setTenantId(tenantId);

        appointment = appointmentRepository.save(appointment);

        // Publish event for automation
        eventPublisher.publishEvent(new AppointmentCreatedEvent(this, appointment));

        return AppointmentResponse.from(appointment);
    }

    @Transactional
    public AppointmentResponse updateStatus(UUID appointmentId, String status) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new BusinessException("Appointment not found", HttpStatus.NOT_FOUND));

        appointment.setStatus(Appointment.AppointmentStatus.valueOf(status));
        appointment = appointmentRepository.save(appointment);
        return AppointmentResponse.from(appointment);
    }

    @Transactional
    public void cancelAppointment(UUID appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new BusinessException("Appointment not found", HttpStatus.NOT_FOUND));

        appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
        appointmentRepository.save(appointment);
    }

    public record AppointmentCreatedEvent(Object source, Appointment appointment) {
    }
}
