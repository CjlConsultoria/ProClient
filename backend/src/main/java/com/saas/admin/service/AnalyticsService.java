package com.saas.admin.service;

import com.saas.admin.dto.AnalyticsResponse;
import com.saas.auth.repository.UserRepository;
import com.saas.billing.entity.Subscription;
import com.saas.billing.repository.SubscriptionRepository;
import com.saas.tenant.entity.Company;
import com.saas.tenant.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final SubscriptionRepository subscriptionRepository;

    public AnalyticsResponse getAnalytics() {
        long totalCompanies = companyRepository.count();
        long activeCompanies = companyRepository.findByStatus(
                Company.CompanyStatus.ACTIVE,
                org.springframework.data.domain.Pageable.unpaged()
        ).getTotalElements();
        long totalUsers = userRepository.count();

        List<Subscription> allSubs = subscriptionRepository.findAll();
        long activeSubs = allSubs.stream()
                .filter(s -> s.getStatus() == Subscription.SubscriptionStatus.ACTIVE)
                .count();

        BigDecimal mrr = allSubs.stream()
                .filter(s -> s.getStatus() == Subscription.SubscriptionStatus.ACTIVE)
                .map(s -> s.getPlan().getPrice())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal arr = mrr.multiply(BigDecimal.valueOf(12));

        long cancelledSubs = allSubs.stream()
                .filter(s -> s.getStatus() == Subscription.SubscriptionStatus.CANCELLED)
                .count();
        double churnRate = totalCompanies > 0 ? (double) cancelledSubs / totalCompanies * 100 : 0;

        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0);
        long newThisMonth = companyRepository.findAll().stream()
                .filter(c -> c.getCreatedAt() != null && c.getCreatedAt().isAfter(startOfMonth))
                .count();

        return AnalyticsResponse.builder()
                .totalCompanies(totalCompanies)
                .activeCompanies(activeCompanies)
                .totalUsers(totalUsers)
                .activeSubscriptions(activeSubs)
                .mrr(mrr)
                .arr(arr)
                .churnRate(churnRate)
                .newCompaniesThisMonth(newThisMonth)
                .build();
    }
}
