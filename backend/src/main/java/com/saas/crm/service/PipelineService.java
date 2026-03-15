package com.saas.crm.service;

import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.crm.dto.PipelineRequest;
import com.saas.crm.dto.PipelineResponse;
import com.saas.crm.entity.Pipeline;
import com.saas.crm.entity.PipelineStage;
import com.saas.crm.repository.PipelineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PipelineService {

    private final PipelineRepository pipelineRepository;

    public List<PipelineResponse> getPipelines() {
        UUID tenantId = TenantContext.getTenantId();
        return pipelineRepository.findByTenantId(tenantId).stream()
                .map(PipelineResponse::from)
                .toList();
    }

    public PipelineResponse getPipeline(UUID pipelineId) {
        Pipeline pipeline = pipelineRepository.findById(pipelineId)
                .orElseThrow(() -> new BusinessException("Pipeline not found", HttpStatus.NOT_FOUND));
        return PipelineResponse.from(pipeline);
    }

    public PipelineResponse getDefaultPipeline() {
        UUID tenantId = TenantContext.getTenantId();
        Pipeline pipeline = pipelineRepository.findByTenantIdAndIsDefaultTrue(tenantId)
                .orElseThrow(() -> new BusinessException("No default pipeline found", HttpStatus.NOT_FOUND));
        return PipelineResponse.from(pipeline);
    }

    @Transactional
    public PipelineResponse createPipeline(PipelineRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Pipeline pipeline = new Pipeline();
        pipeline.setTenantId(tenantId);
        pipeline.setName(request.getName());
        pipeline.setDefault(request.isDefault());
        pipeline.setStages(new ArrayList<>());

        if (request.getStages() != null) {
            for (PipelineRequest.StageRequest sr : request.getStages()) {
                PipelineStage stage = new PipelineStage();
                stage.setPipeline(pipeline);
                stage.setName(sr.getName());
                stage.setSortOrder(sr.getSortOrder());
                stage.setColor(sr.getColor());
                pipeline.getStages().add(stage);
            }
        }

        pipeline = pipelineRepository.save(pipeline);
        return PipelineResponse.from(pipeline);
    }

    @Transactional
    public PipelineResponse updatePipeline(UUID pipelineId, PipelineRequest request) {
        Pipeline pipeline = pipelineRepository.findById(pipelineId)
                .orElseThrow(() -> new BusinessException("Pipeline not found", HttpStatus.NOT_FOUND));

        pipeline.setName(request.getName());
        pipeline.setDefault(request.isDefault());

        if (request.getStages() != null) {
            pipeline.getStages().clear();
            for (PipelineRequest.StageRequest sr : request.getStages()) {
                PipelineStage stage = new PipelineStage();
                stage.setPipeline(pipeline);
                stage.setName(sr.getName());
                stage.setSortOrder(sr.getSortOrder());
                stage.setColor(sr.getColor());
                pipeline.getStages().add(stage);
            }
        }

        pipeline = pipelineRepository.save(pipeline);
        return PipelineResponse.from(pipeline);
    }

    @Transactional
    public void deletePipeline(UUID pipelineId) {
        pipelineRepository.deleteById(pipelineId);
    }
}
