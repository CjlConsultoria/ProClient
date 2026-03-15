package com.saas.scheduling.service;

import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.scheduling.dto.AvailabilityRequest;
import com.saas.scheduling.dto.AvailabilityResponse;
import com.saas.scheduling.entity.Availability;
import com.saas.scheduling.repository.AvailabilityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AvailabilityService {

    private final AvailabilityRepository availabilityRepository;

    public List<AvailabilityResponse> getAvailabilities(UUID userId) {
        UUID tenantId = TenantContext.getTenantId();
        return availabilityRepository.findByTenantIdAndUserId(tenantId, userId).stream()
                .map(AvailabilityResponse::from)
                .toList();
    }

    @Transactional
    public AvailabilityResponse createAvailability(AvailabilityRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Availability availability = new Availability();
        availability.setTenantId(tenantId);
        availability.setUserId(request.getUserId());
        availability.setDayOfWeek(request.getDayOfWeek());
        availability.setStartTime(request.getStartTime());
        availability.setEndTime(request.getEndTime());

        availability = availabilityRepository.save(availability);
        return AvailabilityResponse.from(availability);
    }

    @Transactional
    public AvailabilityResponse updateAvailability(UUID availabilityId, AvailabilityRequest request) {
        Availability availability = availabilityRepository.findById(availabilityId)
                .orElseThrow(() -> new BusinessException("Availability not found", HttpStatus.NOT_FOUND));

        availability.setDayOfWeek(request.getDayOfWeek());
        availability.setStartTime(request.getStartTime());
        availability.setEndTime(request.getEndTime());

        availability = availabilityRepository.save(availability);
        return AvailabilityResponse.from(availability);
    }

    @Transactional
    public void deleteAvailability(UUID availabilityId) {
        availabilityRepository.deleteById(availabilityId);
    }
}
