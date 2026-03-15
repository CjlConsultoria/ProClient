package com.saas.admin.service;

import com.saas.admin.dto.AdminCompanyResponse;
import com.saas.billing.entity.Subscription;
import com.saas.billing.repository.SubscriptionRepository;
import com.saas.common.exception.BusinessException;
import com.saas.tenant.entity.Company;
import com.saas.tenant.repository.CompanyRepository;
import com.saas.tenant.repository.CompanyUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final CompanyRepository companyRepository;
    private final CompanyUserRepository companyUserRepository;
    private final SubscriptionRepository subscriptionRepository;

    public Page<AdminCompanyResponse> getAllCompanies(Pageable pageable) {
        return companyRepository.findAll(pageable).map(company -> {
            Subscription sub = subscriptionRepository.findByCompanyId(company.getId()).orElse(null);
            int userCount = companyUserRepository.findByCompanyId(company.getId()).size();

            return AdminCompanyResponse.from(
                    company,
                    sub != null ? sub.getPlan().getName() : "None",
                    sub != null ? sub.getStatus().name() : "NONE",
                    userCount
            );
        });
    }

    @Transactional
    public void suspendCompany(UUID companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new BusinessException("Company not found", HttpStatus.NOT_FOUND));
        company.setStatus(Company.CompanyStatus.SUSPENDED);
        companyRepository.save(company);
    }

    @Transactional
    public void activateCompany(UUID companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new BusinessException("Company not found", HttpStatus.NOT_FOUND));
        company.setStatus(Company.CompanyStatus.ACTIVE);
        companyRepository.save(company);
    }
}
