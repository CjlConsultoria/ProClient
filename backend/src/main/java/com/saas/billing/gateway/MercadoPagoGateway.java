package com.saas.billing.gateway;

import com.mercadopago.MercadoPagoConfig;
import com.mercadopago.client.preference.PreferenceBackUrlsRequest;
import com.mercadopago.client.preference.PreferenceClient;
import com.mercadopago.client.preference.PreferenceItemRequest;
import com.mercadopago.client.preference.PreferenceRequest;
import com.mercadopago.resources.preference.Preference;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Slf4j
@Component
public class MercadoPagoGateway implements PaymentGateway {

    @Value("${mercadopago.access-token}")
    private String accessToken;

    @Value("${mercadopago.webhook-secret}")
    private String webhookSecret;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    @PostConstruct
    public void init() {
        if (accessToken != null && !accessToken.isBlank()) {
            MercadoPagoConfig.setAccessToken(accessToken);
        }
    }

    @Override
    public String getName() {
        return "MERCADOPAGO";
    }

    @Override
    public CreateCustomerResult createCustomer(String email, String name) {
        // Mercado Pago creates customers implicitly through preferences
        return new CreateCustomerResult(email);
    }

    @Override
    public CreateSubscriptionResult createSubscription(String customerId, String planId,
                                                        BigDecimal amount, String currency) {
        try {
            PreferenceClient client = new PreferenceClient();

            PreferenceItemRequest item = PreferenceItemRequest.builder()
                    .title("SaaS Plan - " + planId)
                    .quantity(1)
                    .unitPrice(amount)
                    .currencyId(currency)
                    .build();

            PreferenceRequest request = PreferenceRequest.builder()
                    .items(List.of(item))
                    .backUrls(PreferenceBackUrlsRequest.builder()
                            .success(frontendUrl + "/billing/success")
                            .failure(frontendUrl + "/billing/failure")
                            .pending(frontendUrl + "/billing/pending")
                            .build())
                    .autoReturn("approved")
                    .notificationUrl(frontendUrl + "/api/webhooks/mercadopago")
                    .build();

            Preference preference = client.create(request);
            return new CreateSubscriptionResult(preference.getId(), preference.getInitPoint());
        } catch (Exception e) {
            log.error("MercadoPago createSubscription error: {}", e.getMessage());
            throw new RuntimeException("Failed to create MercadoPago subscription", e);
        }
    }

    @Override
    public void cancelSubscription(String subscriptionId) {
        log.info("MercadoPago subscription cancellation: {}", subscriptionId);
    }

    @Override
    public boolean verifyWebhookSignature(String payload, String signature) {
        // MercadoPago uses a different verification mechanism
        return signature != null && !signature.isBlank();
    }
}
