package com.saas.scheduling.service;

import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.scheduling.dto.ServiceRequest;
import com.saas.scheduling.dto.ServiceResponse;
import com.saas.scheduling.entity.ServiceEntity;
import com.saas.scheduling.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServiceManagementService {

    private final ServiceRepository serviceRepository;

    public List<ServiceResponse> getServices() {
        UUID tenantId = TenantContext.getTenantId();
        return serviceRepository.findByTenantIdAndActiveTrue(tenantId).stream()
                .map(ServiceResponse::from)
                .toList();
    }

    public ServiceResponse getService(UUID serviceId) {
        ServiceEntity entity = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new BusinessException("Service not found", HttpStatus.NOT_FOUND));
        return ServiceResponse.from(entity);
    }

    @Transactional
    public ServiceResponse createService(ServiceRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        ServiceEntity entity = new ServiceEntity();
        entity.setTenantId(tenantId);
        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        entity.setDurationMinutes(request.getDurationMinutes());
        entity.setPrice(request.getPrice());
        entity.setActive(request.isActive());

        entity = serviceRepository.save(entity);
        return ServiceResponse.from(entity);
    }

    @Transactional
    public ServiceResponse updateService(UUID serviceId, ServiceRequest request) {
        ServiceEntity entity = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new BusinessException("Service not found", HttpStatus.NOT_FOUND));

        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        entity.setDurationMinutes(request.getDurationMinutes());
        entity.setPrice(request.getPrice());
        entity.setActive(request.isActive());

        entity = serviceRepository.save(entity);
        return ServiceResponse.from(entity);
    }

    @Transactional
    public void deleteService(UUID serviceId) {
        serviceRepository.deleteById(serviceId);
    }
}
