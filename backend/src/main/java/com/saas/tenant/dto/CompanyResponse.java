package com.saas.tenant.dto;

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
public class CompanyResponse {

    private UUID id;
    private String name;
    private String slug;
    private String logoUrl;
    private String phone;
    private String status;
    private LocalDateTime createdAt;

    public static CompanyResponse from(Company company) {
        return CompanyResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .slug(company.getSlug())
                .logoUrl(company.getLogoUrl())
                .phone(company.getPhone())
                .status(company.getStatus().name())
                .createdAt(company.getCreatedAt())
                .build();
    }
}
