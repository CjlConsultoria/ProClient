package com.saas.scheduling.repository;

import com.saas.scheduling.entity.Availability;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AvailabilityRepository extends JpaRepository<Availability, UUID> {

    List<Availability> findByTenantIdAndUserId(UUID tenantId, UUID userId);

    List<Availability> findByTenantIdAndUserIdAndDayOfWeek(UUID tenantId, UUID userId, int dayOfWeek);
}
