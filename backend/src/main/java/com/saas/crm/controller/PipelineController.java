package com.saas.crm.controller;

import com.saas.common.dto.ApiResponse;
import com.saas.crm.dto.PipelineRequest;
import com.saas.crm.dto.PipelineResponse;
import com.saas.crm.service.PipelineService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/pipelines")
@RequiredArgsConstructor
public class PipelineController {

    private final PipelineService pipelineService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<PipelineResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(pipelineService.getPipelines()));
    }

    @GetMapping("/default")
    public ResponseEntity<ApiResponse<PipelineResponse>> getDefault() {
        return ResponseEntity.ok(ApiResponse.ok(pipelineService.getDefaultPipeline()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PipelineResponse>> get(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(pipelineService.getPipeline(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<PipelineResponse>> create(@Valid @RequestBody PipelineRequest request) {
        PipelineResponse response = pipelineService.createPipeline(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<PipelineResponse>> update(@PathVariable UUID id,
                                                                  @Valid @RequestBody PipelineRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(pipelineService.updatePipeline(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        pipelineService.deletePipeline(id);
        return ResponseEntity.noContent().build();
    }
}
