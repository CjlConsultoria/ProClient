package com.saas.scheduling.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.scheduling.dto.ServiceRequest;
import com.saas.scheduling.dto.ServiceResponse;
import com.saas.scheduling.service.ServiceManagementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {

    private final ServiceManagementService serviceManagementService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ServiceResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(serviceManagementService.getServices()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ServiceResponse>> get(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(serviceManagementService.getService(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ServiceResponse>> create(@Valid @RequestBody ServiceRequest request) {
        ServiceResponse response = serviceManagementService.createService(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ServiceResponse>> update(@PathVariable UUID id,
                                                                 @Valid @RequestBody ServiceRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(serviceManagementService.updateService(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        serviceManagementService.deleteService(id);
        return ResponseEntity.noContent().build();
    }
}
