package com.saas.crm.service;

import com.saas.common.dto.PageResponse;
import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.crm.dto.DealRequest;
import com.saas.crm.dto.DealResponse;
import com.saas.crm.entity.Deal;
import com.saas.crm.entity.Lead;
import com.saas.crm.entity.PipelineStage;
import com.saas.crm.repository.DealRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DealService {

    private final DealRepository dealRepository;

    public PageResponse<DealResponse> getDeals(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        Page<DealResponse> page = dealRepository.findByTenantId(tenantId, pageable)
                .map(DealResponse::from);
        return PageResponse.from(page);
    }

    public List<DealResponse> getDealsByTenant() {
        UUID tenantId = TenantContext.getTenantId();
        return dealRepository.findByTenantId(tenantId, Pageable.unpaged())
                .map(DealResponse::from)
                .getContent();
    }

    public DealResponse getDeal(UUID dealId) {
        Deal deal = dealRepository.findById(dealId)
                .orElseThrow(() -> new BusinessException("Deal not found", HttpStatus.NOT_FOUND));
        return DealResponse.from(deal);
    }

    @Transactional
    public DealResponse createDeal(DealRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Deal deal = new Deal();
        deal.setTenantId(tenantId);
        deal.setTitle(request.getTitle());
        deal.setValue(request.getValue());
        deal.setStatus(Deal.DealStatus.OPEN);

        if (request.getLeadId() != null) {
            Lead lead = new Lead();
            lead.setId(request.getLeadId());
            deal.setLead(lead);
        }

        if (request.getPipelineStageId() != null) {
            PipelineStage stage = new PipelineStage();
            stage.setId(request.getPipelineStageId());
            deal.setPipelineStage(stage);
        }

        deal = dealRepository.save(deal);
        return DealResponse.from(deal);
    }

    @Transactional
    public DealResponse updateDeal(UUID dealId, DealRequest request) {
        Deal deal = dealRepository.findById(dealId)
                .orElseThrow(() -> new BusinessException("Deal not found", HttpStatus.NOT_FOUND));

        deal.setTitle(request.getTitle());
        deal.setValue(request.getValue());

        if (request.getLeadId() != null) {
            Lead lead = new Lead();
            lead.setId(request.getLeadId());
            deal.setLead(lead);
        }

        if (request.getPipelineStageId() != null) {
            PipelineStage stage = new PipelineStage();
            stage.setId(request.getPipelineStageId());
            deal.setPipelineStage(stage);
        }

        deal = dealRepository.save(deal);
        return DealResponse.from(deal);
    }

    @Transactional
    public DealResponse moveStage(UUID dealId, UUID stageId) {
        Deal deal = dealRepository.findById(dealId)
                .orElseThrow(() -> new BusinessException("Deal not found", HttpStatus.NOT_FOUND));

        PipelineStage stage = new PipelineStage();
        stage.setId(stageId);
        deal.setPipelineStage(stage);

        deal = dealRepository.save(deal);
        return DealResponse.from(deal);
    }

    @Transactional
    public DealResponse updateStatus(UUID dealId, String status) {
        Deal deal = dealRepository.findById(dealId)
                .orElseThrow(() -> new BusinessException("Deal not found", HttpStatus.NOT_FOUND));

        deal.setStatus(Deal.DealStatus.valueOf(status));
        if ("WON".equals(status) || "LOST".equals(status)) {
            deal.setClosedAt(LocalDateTime.now());
        }

        deal = dealRepository.save(deal);
        return DealResponse.from(deal);
    }

    @Transactional
    public void deleteDeal(UUID dealId) {
        dealRepository.deleteById(dealId);
    }
}
