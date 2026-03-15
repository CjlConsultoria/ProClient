package com.saas.crm.service;

import com.saas.common.dto.PageResponse;
import com.saas.common.exception.BusinessException;
import com.saas.common.util.TenantContext;
import com.saas.crm.dto.CustomerRequest;
import com.saas.crm.dto.CustomerResponse;
import com.saas.crm.entity.Customer;
import com.saas.crm.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;

    public PageResponse<CustomerResponse> getCustomers(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        Page<CustomerResponse> page = customerRepository.findByTenantId(tenantId, pageable)
                .map(CustomerResponse::from);
        return PageResponse.from(page);
    }

    public CustomerResponse getCustomer(UUID customerId) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new BusinessException("Customer not found", HttpStatus.NOT_FOUND));
        return CustomerResponse.from(customer);
    }

    @Transactional
    public CustomerResponse createCustomer(CustomerRequest request) {
        UUID tenantId = TenantContext.getTenantId();

        Customer customer = new Customer();
        customer.setTenantId(tenantId);
        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setNotes(request.getNotes());

        customer = customerRepository.save(customer);
        return CustomerResponse.from(customer);
    }

    @Transactional
    public CustomerResponse updateCustomer(UUID customerId, CustomerRequest request) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new BusinessException("Customer not found", HttpStatus.NOT_FOUND));

        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setNotes(request.getNotes());

        customer = customerRepository.save(customer);
        return CustomerResponse.from(customer);
    }

    @Transactional
    public void deleteCustomer(UUID customerId) {
        customerRepository.deleteById(customerId);
    }
}
