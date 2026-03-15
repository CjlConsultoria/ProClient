package com.saas.tenant.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.config.security.CurrentUser;
import com.saas.tenant.dto.CompanyResponse;
import com.saas.tenant.dto.CompanyUserResponse;
import com.saas.tenant.dto.CreateCompanyRequest;
import com.saas.tenant.dto.InviteUserRequest;
import com.saas.tenant.service.CompanyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyController {

    private final CompanyService companyService;

    @PostMapping
    public ResponseEntity<ApiResponse<CompanyResponse>> create(
            @Valid @RequestBody CreateCompanyRequest request,
            @CurrentUser UUID userId) {
        CompanyResponse response = companyService.createCompany(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Company created", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CompanyResponse>>> list(@CurrentUser UUID userId) {
        List<CompanyResponse> companies = companyService.getUserCompanies(userId);
        return ResponseEntity.ok(ApiResponse.ok(companies));
    }

    @GetMapping("/{companyId}")
    public ResponseEntity<ApiResponse<CompanyResponse>> get(
            @PathVariable UUID companyId,
            @CurrentUser UUID userId) {
        CompanyResponse response = companyService.getCompany(companyId, userId);
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @GetMapping("/{companyId}/users")
    public ResponseEntity<ApiResponse<List<CompanyUserResponse>>> listUsers(
            @PathVariable UUID companyId) {
        List<CompanyUserResponse> users = companyService.getCompanyUsers(companyId);
        return ResponseEntity.ok(ApiResponse.ok(users));
    }

    @PostMapping("/{companyId}/invite")
    public ResponseEntity<ApiResponse<Void>> invite(
            @PathVariable UUID companyId,
            @Valid @RequestBody InviteUserRequest request,
            @CurrentUser UUID userId) {
        companyService.inviteUser(companyId, request, userId);
        return ResponseEntity.ok(ApiResponse.ok("User invited", null));
    }

    @DeleteMapping("/{companyId}/users/{companyUserId}")
    public ResponseEntity<Void> removeUser(
            @PathVariable UUID companyId,
            @PathVariable UUID companyUserId,
            @CurrentUser UUID userId) {
        companyService.removeUser(companyId, companyUserId, userId);
        return ResponseEntity.noContent().build();
    }
}
