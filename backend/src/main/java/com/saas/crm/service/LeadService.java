package com.saas.crm.service;

import com.saas.common.dto.PageResponse;
import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.crm.dto.LeadRequest;
import com.saas.crm.dto.LeadResponse;
import com.saas.crm.entity.Lead;
import com.saas.crm.entity.PipelineStage;
import com.saas.crm.repository.LeadRepository;
import com.saas.crm.repository.PipelineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final PipelineRepository pipelineRepository;
    private final ApplicationEventPublisher eventPublisher;

    public PageResponse<LeadResponse> getLeads(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        Page<LeadResponse> page = leadRepository.findByTenantId(tenantId, pageable)
                .map(LeadResponse::from);
        return PageResponse.from(page);
    }

    public LeadResponse getLead(UUID leadId) {
        Lead lead = leadRepository.findById(leadId)
                .orElseThrow(() -> new BusinessException("Lead not found", HttpStatus.NOT_FOUND));
        return LeadResponse.from(lead);
    }

    @Transactional
    public LeadResponse createLead(LeadRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Lead lead = new Lead();
        lead.setTenantId(tenantId);
        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());
        lead.setSource(request.getSource());
        lead.setScore(request.getScore());
        lead.setAssignedTo(request.getAssignedTo());
        lead.setNotes(request.getNotes());

        if (request.getPipelineStageId() != null) {
            PipelineStage stage = new PipelineStage();
            stage.setId(request.getPipelineStageId());
            lead.setPipelineStage(stage);
        }

        lead = leadRepository.save(lead);

        // Publish event for automation engine
        eventPublisher.publishEvent(new LeadCreatedEvent(this, lead));

        return LeadResponse.from(lead);
    }

    @Transactional
    public LeadResponse updateLead(UUID leadId, LeadRequest request) {
        Lead lead = leadRepository.findById(leadId)
                .orElseThrow(() -> new BusinessException("Lead not found", HttpStatus.NOT_FOUND));

        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());
        lead.setSource(request.getSource());
        lead.setScore(request.getScore());
        lead.setAssignedTo(request.getAssignedTo());
        lead.setNotes(request.getNotes());

        lead = leadRepository.save(lead);
        return LeadResponse.from(lead);
    }

    @Transactional
    public void deleteLead(UUID leadId) {
        leadRepository.deleteById(leadId);
    }

    // Domain Event
    public record LeadCreatedEvent(Object source, Lead lead) {
    }
}
