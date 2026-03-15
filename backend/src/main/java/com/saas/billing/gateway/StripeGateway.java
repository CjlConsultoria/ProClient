package com.saas.billing.gateway;

import com.stripe.Stripe;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.exception.StripeException;
import com.stripe.model.Customer;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import com.stripe.param.CustomerCreateParams;
import com.stripe.param.checkout.SessionCreateParams;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Slf4j
@Component
public class StripeGateway implements PaymentGateway {

    @Value("${stripe.secret-key}")
    private String secretKey;

    @Value("${stripe.webhook-secret}")
    private String webhookSecret;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    @PostConstruct
    public void init() {
        if (secretKey != null && !secretKey.isBlank()) {
            Stripe.apiKey = secretKey;
        }
    }

    @Override
    public String getName() {
        return "STRIPE";
    }

    @Override
    public CreateCustomerResult createCustomer(String email, String name) {
        try {
            CustomerCreateParams params = CustomerCreateParams.builder()
                    .setEmail(email)
                    .setName(name)
                    .build();
            Customer customer = Customer.create(params);
            return new CreateCustomerResult(customer.getId());
        } catch (StripeException e) {
            log.error("Stripe createCustomer error: {}", e.getMessage());
            throw new RuntimeException("Failed to create Stripe customer", e);
        }
    }

    @Override
    public CreateSubscriptionResult createSubscription(String customerId, String planId,
                                                        BigDecimal amount, String currency) {
        try {
            SessionCreateParams params = SessionCreateParams.builder()
                    .setCustomer(customerId)
                    .setMode(SessionCreateParams.Mode.SUBSCRIPTION)
                    .addLineItem(SessionCreateParams.LineItem.builder()
                            .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                                    .setCurrency(currency.toLowerCase())
                                    .setUnitAmount(amount.multiply(BigDecimal.valueOf(100)).longValue())
                                    .setRecurring(SessionCreateParams.LineItem.PriceData.Recurring.builder()
                                            .setInterval(SessionCreateParams.LineItem.PriceData.Recurring.Interval.MONTH)
                                            .build())
                                    .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                            .setName("SaaS Plan - " + planId)
                                            .build())
                                    .build())
                            .setQuantity(1L)
                            .build())
                    .setSuccessUrl(frontendUrl + "/billing/success?session_id={CHECKOUT_SESSION_ID}")
                    .setCancelUrl(frontendUrl + "/billing/cancel")
                    .build();

            Session session = Session.create(params);
            return new CreateSubscriptionResult(session.getSubscription(), session.getUrl());
        } catch (StripeException e) {
            log.error("Stripe createSubscription error: {}", e.getMessage());
            throw new RuntimeException("Failed to create Stripe subscription", e);
        }
    }

    @Override
    public void cancelSubscription(String subscriptionId) {
        try {
            com.stripe.model.Subscription subscription =
                    com.stripe.model.Subscription.retrieve(subscriptionId);
            subscription.cancel();
        } catch (StripeException e) {
            log.error("Stripe cancelSubscription error: {}", e.getMessage());
            throw new RuntimeException("Failed to cancel Stripe subscription", e);
        }
    }

    @Override
    public boolean verifyWebhookSignature(String payload, String signature) {
        try {
            Webhook.constructEvent(payload, signature, webhookSecret);
            return true;
        } catch (SignatureVerificationException e) {
            return false;
        }
    }
}
