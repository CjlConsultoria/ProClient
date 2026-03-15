package com.saas.crm.repository;

import com.saas.crm.entity.Pipeline;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PipelineRepository extends JpaRepository<Pipeline, UUID> {

    List<Pipeline> findByTenantId(UUID tenantId);

    Optional<Pipeline> findByTenantIdAndIsDefaultTrue(UUID tenantId);
}
