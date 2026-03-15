package com.saas.messaging.repository;

import com.saas.messaging.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface NotificationRepository extends JpaRepository<Notification, UUID> {

    Page<Notification> findByTenantIdAndUserId(UUID tenantId, UUID userId, Pageable pageable);

    long countByTenantIdAndUserIdAndReadFalse(UUID tenantId, UUID userId);
}
