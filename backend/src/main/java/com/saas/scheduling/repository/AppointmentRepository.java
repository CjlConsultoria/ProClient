package com.saas.scheduling.repository;

import com.saas.scheduling.entity.Appointment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {

    Page<Appointment> findByTenantId(UUID tenantId, Pageable pageable);

    List<Appointment> findByTenantIdAndUserIdAndStartAtBetween(
            UUID tenantId, UUID userId, LocalDateTime start, LocalDateTime end);

    @Query("SELECT a FROM Appointment a WHERE a.tenantId = :tenantId AND a.startAt BETWEEN :start AND :end")
    List<Appointment> findByTenantIdAndDateRange(UUID tenantId, LocalDateTime start, LocalDateTime end);
}
