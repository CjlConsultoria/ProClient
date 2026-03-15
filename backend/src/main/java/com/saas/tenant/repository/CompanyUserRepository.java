package com.saas.tenant.repository;

import com.saas.tenant.entity.CompanyUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CompanyUserRepository extends JpaRepository<CompanyUser, UUID> {

    List<CompanyUser> findByUserId(UUID userId);

    List<CompanyUser> findByCompanyId(UUID companyId);

    Optional<CompanyUser> findByCompanyIdAndUserId(UUID companyId, UUID userId);

    boolean existsByCompanyIdAndUserId(UUID companyId, UUID userId);
}
