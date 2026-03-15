package com.saas.billing.repository;

import com.saas.billing.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface SubscriptionRepository extends JpaRepository<Subscription, UUID> {

    Optional<Subscription> findByCompanyId(UUID companyId);

    Optional<Subscription> findByGatewaySubscriptionId(String gatewaySubscriptionId);

    Optional<Subscription> findByGatewayCustomerId(String gatewayCustomerId);
}
