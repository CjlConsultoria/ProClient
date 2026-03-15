package com.saas.scheduling.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.scheduling.dto.AvailabilityRequest;
import com.saas.scheduling.dto.AvailabilityResponse;
import com.saas.scheduling.service.AvailabilityService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/availabilities")
@RequiredArgsConstructor
public class AvailabilityController {

    private final AvailabilityService availabilityService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<AvailabilityResponse>>> list(@RequestParam UUID userId) {
        return ResponseEntity.ok(ApiResponse.ok(availabilityService.getAvailabilities(userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AvailabilityResponse>> create(@Valid @RequestBody AvailabilityRequest request) {
        AvailabilityResponse response = availabilityService.createAvailability(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AvailabilityResponse>> update(@PathVariable UUID id,
                                                                      @Valid @RequestBody AvailabilityRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(availabilityService.updateAvailability(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        availabilityService.deleteAvailability(id);
        return ResponseEntity.noContent().build();
    }
}
