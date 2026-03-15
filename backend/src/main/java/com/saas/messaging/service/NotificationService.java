package com.saas.messaging.service;

import com.saas.common.util.TenantContext;
import com.saas.messaging.entity.Notification;
import com.saas.messaging.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public void createNotification(UUID tenantId, UUID userId, String type, String title, String content) {
        Notification notification = Notification.builder()
                .userId(userId)
                .type(type)
                .title(title)
                .content(content)
                .build();
        notification.setTenantId(tenantId);
        notificationRepository.save(notification);
    }

    public Page<Notification> getUserNotifications(UUID userId, Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return notificationRepository.findByTenantIdAndUserId(tenantId, userId, pageable);
    }

    public long getUnreadCount(UUID userId) {
        UUID tenantId = TenantContext.getTenantId();
        return notificationRepository.countByTenantIdAndUserIdAndReadFalse(tenantId, userId);
    }

    @Transactional
    public void markAsRead(UUID notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }
}
