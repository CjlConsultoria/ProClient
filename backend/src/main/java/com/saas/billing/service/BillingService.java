package com.saas.billing.service;

import com.saas.auth.entity.User;
import com.saas.auth.repository.UserRepository;
import com.saas.billing.dto.*;
import com.saas.billing.entity.Payment;
import com.saas.billing.entity.Plan;
import com.saas.billing.entity.Subscription;
import com.saas.billing.gateway.MercadoPagoGateway;
import com.saas.billing.gateway.PaymentGateway;
import com.saas.billing.gateway.StripeGateway;
import com.saas.billing.repository.PaymentRepository;
import com.saas.billing.repository.PlanRepository;
import com.saas.billing.repository.SubscriptionRepository;
import com.saas.common.exception.BusinessException;
import com.saas.tenant.entity.Company;
import com.saas.tenant.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class BillingService {

    private final PlanRepository planRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final PaymentRepository paymentRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final StripeGateway stripeGateway;
    private final MercadoPagoGateway mercadoPagoGateway;

    public List<PlanResponse> getPlans() {
        return planRepository.findByActiveTrueOrderBySortOrder().stream()
                .map(PlanResponse::from)
                .toList();
    }

    @Transactional
    public CheckoutResponse checkout(CheckoutRequest request, UUID userId) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new BusinessException("Company not found", HttpStatus.NOT_FOUND));

        Plan plan = planRepository.findById(request.getPlanId())
                .orElseThrow(() -> new BusinessException("Plan not found", HttpStatus.NOT_FOUND));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("User not found", HttpStatus.NOT_FOUND));

        PaymentGateway gateway = resolveGateway(request.getGateway());

        // Create customer in gateway
        PaymentGateway.CreateCustomerResult customer =
                gateway.createCustomer(user.getEmail(), user.getName());

        // Create subscription in gateway
        PaymentGateway.CreateSubscriptionResult result =
                gateway.createSubscription(customer.customerId(), plan.getSlug(),
                        plan.getPrice(), plan.getCurrency());

        // Save subscription
        Subscription subscription = Subscription.builder()
                .company(company)
                .plan(plan)
                .gateway(gateway.getName())
                .gatewayCustomerId(customer.customerId())
                .gatewaySubscriptionId(result.subscriptionId())
                .status(Subscription.SubscriptionStatus.PENDING)
                .build();

        subscription = subscriptionRepository.save(subscription);

        return CheckoutResponse.builder()
                .subscriptionId(subscription.getId())
                .checkoutUrl(result.checkoutUrl())
                .gateway(gateway.getName())
                .build();
    }

    @Transactional
    public void handlePaymentSuccess(String gatewaySubscriptionId, String gatewayPaymentId,
                                     String gateway) {
        Subscription subscription = subscriptionRepository
                .findByGatewaySubscriptionId(gatewaySubscriptionId)
                .orElse(null);

        if (subscription == null) {
            log.warn("Subscription not found for gateway ID: {}", gatewaySubscriptionId);
            return;
        }

        subscription.setStatus(Subscription.SubscriptionStatus.ACTIVE);
        subscription.setCurrentPeriodStart(LocalDateTime.now());
        subscription.setCurrentPeriodEnd(LocalDateTime.now().plusMonths(1));
        subscriptionRepository.save(subscription);

        // Activate company
        Company company = subscription.getCompany();
        company.setStatus(Company.CompanyStatus.ACTIVE);
        companyRepository.save(company);

        // Record payment
        Payment payment = Payment.builder()
                .subscription(subscription)
                .company(company)
                .amount(subscription.getPlan().getPrice())
                .currency(subscription.getPlan().getCurrency())
                .gateway(gateway)
                .gatewayPaymentId(gatewayPaymentId)
                .status(Payment.PaymentStatus.PAID)
                .paidAt(LocalDateTime.now())
                .build();

        paymentRepository.save(payment);

        log.info("Payment success for company: {}", company.getName());
    }

    @Transactional
    public void handlePaymentFailed(String gatewaySubscriptionId, String reason) {
        Subscription subscription = subscriptionRepository
                .findByGatewaySubscriptionId(gatewaySubscriptionId)
                .orElse(null);

        if (subscription == null) return;

        subscription.setStatus(Subscription.SubscriptionStatus.PAST_DUE);
        subscriptionRepository.save(subscription);

        log.warn("Payment failed for company: {} - reason: {}",
                subscription.getCompany().getName(), reason);
    }

    @Transactional
    public void handleSubscriptionCancelled(String gatewaySubscriptionId) {
        Subscription subscription = subscriptionRepository
                .findByGatewaySubscriptionId(gatewaySubscriptionId)
                .orElse(null);

        if (subscription == null) return;

        subscription.setStatus(Subscription.SubscriptionStatus.CANCELLED);
        subscription.setCancelledAt(LocalDateTime.now());
        subscriptionRepository.save(subscription);

        Company company = subscription.getCompany();
        company.setStatus(Company.CompanyStatus.SUSPENDED);
        companyRepository.save(company);

        log.info("Subscription cancelled for company: {}", company.getName());
    }

    public SubscriptionResponse getSubscription(UUID companyId) {
        Subscription sub = subscriptionRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new BusinessException("No subscription found", HttpStatus.NOT_FOUND));
        return SubscriptionResponse.from(sub);
    }

    @Transactional
    public void cancelSubscription(UUID companyId) {
        Subscription subscription = subscriptionRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new BusinessException("No subscription found", HttpStatus.NOT_FOUND));

        subscription.setStatus(Subscription.SubscriptionStatus.CANCELLED);
        subscription.setCancelledAt(LocalDateTime.now());
        subscriptionRepository.save(subscription);

        Company company = subscription.getCompany();
        company.setStatus(Company.CompanyStatus.SUSPENDED);
        companyRepository.save(company);

        log.info("Subscription cancelled by user for company: {}", company.getName());
    }

    private PaymentGateway resolveGateway(String name) {
        return switch (name.toUpperCase()) {
            case "MERCADOPAGO" -> mercadoPagoGateway;
            default -> stripeGateway;
        };
    }
}
