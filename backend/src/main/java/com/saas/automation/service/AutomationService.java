package com.saas.automation.service;

import com.saas.automation.dto.AutomationRequest;
import com.saas.automation.dto.AutomationResponse;
import com.saas.automation.entity.*;
import com.saas.automation.repository.AutomationRepository;
import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AutomationService {

    private final AutomationRepository automationRepository;

    public List<AutomationResponse> getAutomations() {
        UUID tenantId = TenantContext.getTenantId();
        return automationRepository.findByTenantId(tenantId).stream()
                .map(AutomationResponse::from)
                .toList();
    }

    public AutomationResponse getAutomation(UUID id) {
        Automation automation = automationRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Automation not found", HttpStatus.NOT_FOUND));
        return AutomationResponse.from(automation);
    }

    @Transactional
    public AutomationResponse createAutomation(AutomationRequest request, UUID userId) {
        UUID tenantId = TenantContext.getTenantId();

        Automation automation = new Automation();
        automation.setTenantId(tenantId);
        automation.setName(request.getName());
        automation.setDescription(request.getDescription());
        automation.setActive(request.isActive());
        automation.setCreatedBy(userId);

        if (request.getTriggers() != null) {
            request.getTriggers().forEach(t -> {
                AutomationTrigger trigger = new AutomationTrigger();
                trigger.setAutomation(automation);
                trigger.setEventType(t.getEventType());
                trigger.setConfig(t.getConfig());
                automation.getTriggers().add(trigger);
            });
        }

        if (request.getConditions() != null) {
            request.getConditions().forEach(c -> {
                AutomationCondition condition = new AutomationCondition();
                condition.setAutomation(automation);
                condition.setField(c.getField());
                condition.setOperator(c.getOperator());
                condition.setValue(c.getValue());
                automation.getConditions().add(condition);
            });
        }

        if (request.getActions() != null) {
            request.getActions().forEach(a -> {
                AutomationAction action = new AutomationAction();
                action.setAutomation(automation);
                action.setActionType(a.getActionType());
                action.setConfig(a.getConfig());
                action.setSortOrder(a.getSortOrder());
                automation.getActions().add(action);
            });
        }

        return AutomationResponse.from(automationRepository.save(automation));
    }

    @Transactional
    public void deleteAutomation(UUID id) {
        automationRepository.deleteById(id);
    }

    @Transactional
    public AutomationResponse toggleAutomation(UUID id) {
        Automation automation = automationRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Automation not found", HttpStatus.NOT_FOUND));
        automation.setActive(!automation.isActive());
        return AutomationResponse.from(automationRepository.save(automation));
    }
}
