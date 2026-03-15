package com.saas.admin.dto;

import com.saas.tenant.entity.Company;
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
public class AdminCompanyResponse {

    private UUID id;
    private String name;
    private String slug;
    private String status;
    private String planName;
    private String subscriptionStatus;
    private int userCount;
    private LocalDateTime createdAt;

    public static AdminCompanyResponse from(Company company, String planName,
                                             String subscriptionStatus, int userCount) {
        return AdminCompanyResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .slug(company.getSlug())
                .status(company.getStatus().name())
                .planName(planName)
                .subscriptionStatus(subscriptionStatus)
                .userCount(userCount)
                .createdAt(company.getCreatedAt())
                .build();
    }
}
