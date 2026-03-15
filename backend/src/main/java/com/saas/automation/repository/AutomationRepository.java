package com.saas.automation.repository;

import com.saas.automation.entity.Automation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface AutomationRepository extends JpaRepository<Automation, UUID> {

    List<Automation> findByTenantId(UUID tenantId);

    @Query("SELECT a FROM Automation a JOIN a.triggers t WHERE a.tenantId = :tenantId AND a.active = true AND t.eventType = :eventType")
    List<Automation> findActiveByTenantIdAndEventType(UUID tenantId, String eventType);
}
