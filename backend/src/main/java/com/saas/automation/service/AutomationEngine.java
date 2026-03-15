package com.saas.automation.service;

import com.saas.automation.entity.Automation;
import com.saas.automation.entity.AutomationAction;
import com.saas.automation.repository.AutomationRepository;
import com.saas.config.RabbitConfig;
import com.saas.crm.service.LeadService;
import com.saas.scheduling.service.AppointmentService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class AutomationEngine {

    private final AutomationRepository automationRepository;
    private final RabbitTemplate rabbitTemplate;

    @Autowired
    public AutomationEngine(AutomationRepository automationRepository,
                            @Autowired(required = false) RabbitTemplate rabbitTemplate) {
        this.automationRepository = automationRepository;
        this.rabbitTemplate = rabbitTemplate;
    }

    @Async
    @EventListener
    public void onLeadCreated(LeadService.LeadCreatedEvent event) {
        processEvent(event.lead().getTenantId(), "lead.created", Map.of(
                "leadId", event.lead().getId().toString(),
                "leadName", event.lead().getName(),
                "leadEmail", event.lead().getEmail() != null ? event.lead().getEmail() : "",
                "leadPhone", event.lead().getPhone() != null ? event.lead().getPhone() : "",
                "leadScore", String.valueOf(event.lead().getScore())
        ));
    }

    @Async
    @EventListener
    public void onAppointmentCreated(AppointmentService.AppointmentCreatedEvent event) {
        processEvent(event.appointment().getTenantId(), "appointment.created", Map.of(
                "appointmentId", event.appointment().getId().toString(),
                "startAt", event.appointment().getStartAt().toString(),
                "endAt", event.appointment().getEndAt().toString()
        ));
    }

    private void processEvent(java.util.UUID tenantId, String eventType, Map<String, String> eventData) {
        List<Automation> automations = automationRepository
                .findActiveByTenantIdAndEventType(tenantId, eventType);

        for (Automation automation : automations) {
            if (evaluateConditions(automation, eventData)) {
                executeActions(automation, eventData);
            }
        }
    }

    private boolean evaluateConditions(Automation automation, Map<String, String> eventData) {
        return automation.getConditions().stream().allMatch(condition -> {
            String fieldValue = eventData.getOrDefault(condition.getField(), "");
            return switch (condition.getOperator()) {
                case "equals" -> fieldValue.equals(condition.getValue());
                case "not_equals" -> !fieldValue.equals(condition.getValue());
                case "contains" -> fieldValue.contains(condition.getValue());
                case "greater_than" -> {
                    try {
                        yield Double.parseDouble(fieldValue) > Double.parseDouble(condition.getValue());
                    } catch (NumberFormatException e) {
                        yield false;
                    }
                }
                case "less_than" -> {
                    try {
                        yield Double.parseDouble(fieldValue) < Double.parseDouble(condition.getValue());
                    } catch (NumberFormatException e) {
                        yield false;
                    }
                }
                default -> false;
            };
        });
    }

    private void executeActions(Automation automation, Map<String, String> eventData) {
        if (rabbitTemplate == null) {
            log.warn("RabbitMQ not available, skipping automation actions for tenant: {}", automation.getTenantId());
            return;
        }

        for (AutomationAction action : automation.getActions()) {
            Map<String, Object> message = new HashMap<>();
            message.put("automationId", automation.getId().toString());
            message.put("tenantId", automation.getTenantId().toString());
            message.put("actionType", action.getActionType());
            message.put("config", action.getConfig());
            message.put("eventData", eventData);

            String routingKey = switch (action.getActionType()) {
                case "send_whatsapp" -> "message.whatsapp.send";
                case "send_email" -> "message.email.send";
                default -> "automation.action";
            };

            rabbitTemplate.convertAndSend(RabbitConfig.EXCHANGE, routingKey, message);
            log.info("Automation action dispatched: {} for tenant: {}",
                    action.getActionType(), automation.getTenantId());
        }
    }
}
