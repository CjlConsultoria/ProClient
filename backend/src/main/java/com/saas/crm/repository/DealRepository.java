package com.saas.crm.repository;

import com.saas.crm.entity.Deal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.UUID;

public interface DealRepository extends JpaRepository<Deal, UUID> {

    Page<Deal> findByTenantId(UUID tenantId, Pageable pageable);

    @Query("SELECT COALESCE(SUM(d.value), 0) FROM Deal d WHERE d.tenantId = :tenantId AND d.status = 'WON'")
    BigDecimal sumWonDealsByTenantId(UUID tenantId);
}
