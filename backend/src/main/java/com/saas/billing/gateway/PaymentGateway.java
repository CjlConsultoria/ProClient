package com.saas.billing.gateway;

import java.math.BigDecimal;

public interface PaymentGateway {

    String getName();

    CreateCustomerResult createCustomer(String email, String name);

    CreateSubscriptionResult createSubscription(String customerId, String planId, BigDecimal amount, String currency);

    void cancelSubscription(String subscriptionId);

    boolean verifyWebhookSignature(String payload, String signature);

    record CreateCustomerResult(String customerId) {}

    record CreateSubscriptionResult(String subscriptionId, String checkoutUrl) {}
}
