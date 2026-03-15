package com.saas.crm.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.common.dto.PageResponse;
import com.saas.crm.dto.DealRequest;
import com.saas.crm.dto.DealResponse;
import com.saas.crm.service.DealService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/deals")
@RequiredArgsConstructor
public class DealController {

    private final DealService dealService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<DealResponse>>> list(Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(dealService.getDeals(pageable)));
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<DealResponse>>> listAll() {
        return ResponseEntity.ok(ApiResponse.ok(dealService.getDealsByTenant()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DealResponse>> get(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(dealService.getDeal(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DealResponse>> create(@Valid @RequestBody DealRequest request) {
        DealResponse response = dealService.createDeal(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DealResponse>> update(@PathVariable UUID id,
                                                              @Valid @RequestBody DealRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(dealService.updateDeal(id, request)));
    }

    @PatchMapping("/{id}/stage")
    public ResponseEntity<ApiResponse<DealResponse>> moveStage(@PathVariable UUID id,
                                                                 @RequestBody Map<String, UUID> body) {
        return ResponseEntity.ok(ApiResponse.ok(dealService.moveStage(id, body.get("stageId"))));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<DealResponse>> updateStatus(@PathVariable UUID id,
                                                                    @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok(dealService.updateStatus(id, body.get("status"))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        dealService.deleteDeal(id);
        return ResponseEntity.noContent().build();
    }
}
