package com.saas.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {

    private long totalCompanies;
    private long activeCompanies;
    private long totalUsers;
    private long activeSubscriptions;
    private BigDecimal mrr;
    private BigDecimal arr;
    private double churnRate;
    private long newCompaniesThisMonth;
    private long totalLeads;
    private long totalAppointments;
}
