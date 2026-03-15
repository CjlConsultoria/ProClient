package com.saas.messaging.repository;

import com.saas.messaging.entity.MessageTemplate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface MessageTemplateRepository extends JpaRepository<MessageTemplate, UUID> {

    List<MessageTemplate> findByTenantId(UUID tenantId);

    List<MessageTemplate> findByTenantIdAndChannel(UUID tenantId, MessageTemplate.Channel channel);
}
