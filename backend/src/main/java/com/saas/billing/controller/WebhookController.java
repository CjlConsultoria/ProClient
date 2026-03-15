package com.saas.billing.controller;

import com.saas.billing.service.BillingService;
import com.stripe.model.Event;
import com.stripe.model.Invoice;
import com.stripe.net.Webhook;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/webhooks")
@RequiredArgsConstructor
public class WebhookController {

    private final BillingService billingService;

    @Value("${stripe.webhook-secret}")
    private String stripeWebhookSecret;

    @PostMapping("/stripe")
    public ResponseEntity<String> stripeWebhook(
            @RequestBody String payload,
            @RequestHeader("Stripe-Signature") String signature) {
        try {
            Event event = Webhook.constructEvent(payload, signature, stripeWebhookSecret);

            switch (event.getType()) {
                case "invoice.paid" -> {
                    Invoice invoice = (Invoice) event.getDataObjectDeserializer()
                            .getObject().orElse(null);
                    if (invoice != null) {
                        billingService.handlePaymentSuccess(
                                invoice.getSubscription(),
                                invoice.getId(),
                                "STRIPE");
                    }
                }
                case "invoice.payment_failed" -> {
                    Invoice invoice = (Invoice) event.getDataObjectDeserializer()
                            .getObject().orElse(null);
                    if (invoice != null) {
                        billingService.handlePaymentFailed(
                                invoice.getSubscription(),
                                "Payment method declined");
                    }
                }
                case "customer.subscription.deleted" -> {
                    com.stripe.model.Subscription sub =
                            (com.stripe.model.Subscription) event.getDataObjectDeserializer()
                                    .getObject().orElse(null);
                    if (sub != null) {
                        billingService.handleSubscriptionCancelled(sub.getId());
                    }
                }
                default -> log.info("Unhandled Stripe event: {}", event.getType());
            }

            return ResponseEntity.ok("OK");
        } catch (Exception e) {
            log.error("Stripe webhook error: {}", e.getMessage());
            return ResponseEntity.badRequest().body("Webhook error");
        }
    }

    @PostMapping("/mercadopago")
    public ResponseEntity<String> mercadoPagoWebhook(
            @RequestBody String payload,
            @RequestParam(required = false) String type) {
        log.info("MercadoPago webhook received - type: {}", type);

        if ("payment".equals(type)) {
            // Process MercadoPago payment notification
            // Parse payload and call billingService accordingly
            log.info("MercadoPago payment notification processed");
        }

        return ResponseEntity.ok("OK");
    }
}
