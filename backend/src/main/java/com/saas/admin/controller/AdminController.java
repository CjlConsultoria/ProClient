package com.saas.admin.controller;

import com.saas.admin.dto.AdminCompanyResponse;
import com.saas.admin.dto.AnalyticsResponse;
import com.saas.admin.service.AdminService;
import com.saas.admin.service.AnalyticsService;
import com.saas.common.dto.ApiResponse;
import com.saas.common.dto.PageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final AnalyticsService analyticsService;

    @GetMapping("/companies")
    public ResponseEntity<ApiResponse<Page<AdminCompanyResponse>>> listCompanies(Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllCompanies(pageable)));
    }

    @PostMapping("/companies/{id}/suspend")
    public ResponseEntity<ApiResponse<Void>> suspendCompany(@PathVariable UUID id) {
        adminService.suspendCompany(id);
        return ResponseEntity.ok(ApiResponse.ok("Company suspended", null));
    }

    @PostMapping("/companies/{id}/activate")
    public ResponseEntity<ApiResponse<Void>> activateCompany(@PathVariable UUID id) {
        adminService.activateCompany(id);
        return ResponseEntity.ok(ApiResponse.ok("Company activated", null));
    }

    @GetMapping("/analytics")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> analytics() {
        return ResponseEntity.ok(ApiResponse.ok(analyticsService.getAnalytics()));
    }
}
