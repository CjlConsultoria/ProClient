package com.saas.scheduling.repository;

import com.saas.scheduling.entity.ServiceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ServiceRepository extends JpaRepository<ServiceEntity, UUID> {

    List<ServiceEntity> findByTenantIdAndActiveTrue(UUID tenantId);
}
