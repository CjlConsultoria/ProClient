package com.saas.tenant.service;

import com.saas.auth.entity.Role;
import com.saas.auth.entity.User;
import com.saas.auth.repository.RoleRepository;
import com.saas.auth.repository.UserRepository;
import com.saas.common.exception.BusinessException;
import com.saas.tenant.dto.CompanyResponse;
import com.saas.tenant.dto.CompanyUserResponse;
import com.saas.tenant.dto.CreateCompanyRequest;
import com.saas.tenant.dto.InviteUserRequest;
import com.saas.tenant.entity.Company;
import com.saas.tenant.entity.CompanyUser;
import com.saas.tenant.repository.CompanyRepository;
import com.saas.tenant.repository.CompanyUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CompanyService {

    private final CompanyRepository companyRepository;
    private final CompanyUserRepository companyUserRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Transactional
    public CompanyResponse createCompany(CreateCompanyRequest request, UUID ownerId) {
        String slug = generateSlug(request.getName());

        Company company = Company.builder()
                .name(request.getName())
                .slug(slug)
                .phone(request.getPhone())
                .status(Company.CompanyStatus.PENDING)
                .build();

        company = companyRepository.save(company);

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new BusinessException("User not found", HttpStatus.NOT_FOUND));

        Role ownerRole = roleRepository.findByName("OWNER")
                .orElseThrow(() -> new BusinessException("Role OWNER not found"));

        CompanyUser companyUser = CompanyUser.builder()
                .company(company)
                .user(owner)
                .role(ownerRole)
                .status(CompanyUser.MemberStatus.ACTIVE)
                .joinedAt(LocalDateTime.now())
                .build();

        companyUserRepository.save(companyUser);

        return CompanyResponse.from(company);
    }

    public List<CompanyResponse> getUserCompanies(UUID userId) {
        return companyUserRepository.findByUserId(userId).stream()
                .map(cu -> CompanyResponse.from(cu.getCompany()))
                .toList();
    }

    public CompanyResponse getCompany(UUID companyId, UUID userId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new BusinessException("Company not found", HttpStatus.NOT_FOUND));

        if (!companyUserRepository.existsByCompanyIdAndUserId(companyId, userId)) {
            throw new BusinessException("Access denied", HttpStatus.FORBIDDEN);
        }

        return CompanyResponse.from(company);
    }

    @Transactional
    public void inviteUser(UUID companyId, InviteUserRequest request, UUID inviterId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new BusinessException("Company not found", HttpStatus.NOT_FOUND));

        CompanyUser inviter = companyUserRepository.findByCompanyIdAndUserId(companyId, inviterId)
                .orElseThrow(() -> new BusinessException("Access denied", HttpStatus.FORBIDDEN));

        if (!inviter.getRole().getName().equals("OWNER") && !inviter.getRole().getName().equals("MANAGER")) {
            throw new BusinessException("Only owners and managers can invite users", HttpStatus.FORBIDDEN);
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BusinessException("User not found. They must register first.", HttpStatus.NOT_FOUND));

        if (companyUserRepository.existsByCompanyIdAndUserId(companyId, user.getId())) {
            throw new BusinessException("User already in this company", HttpStatus.CONFLICT);
        }

        Role role = roleRepository.findByName(request.getRoleName())
                .orElseThrow(() -> new BusinessException("Role not found"));

        CompanyUser companyUser = CompanyUser.builder()
                .company(company)
                .user(user)
                .role(role)
                .status(CompanyUser.MemberStatus.INVITED)
                .invitedAt(LocalDateTime.now())
                .build();

        companyUserRepository.save(companyUser);
    }

    public List<CompanyUserResponse> getCompanyUsers(UUID companyId) {
        return companyUserRepository.findByCompanyId(companyId).stream()
                .filter(cu -> cu.getStatus() != CompanyUser.MemberStatus.REMOVED)
                .map(CompanyUserResponse::from)
                .toList();
    }

    @Transactional
    public void removeUser(UUID companyId, UUID companyUserId, UUID requesterId) {
        CompanyUser requester = companyUserRepository.findByCompanyIdAndUserId(companyId, requesterId)
                .orElseThrow(() -> new BusinessException("Access denied", HttpStatus.FORBIDDEN));

        if (!requester.getRole().getName().equals("OWNER") && !requester.getRole().getName().equals("MANAGER")) {
            throw new BusinessException("Only owners and managers can remove users", HttpStatus.FORBIDDEN);
        }

        CompanyUser target = companyUserRepository.findById(companyUserId)
                .orElseThrow(() -> new BusinessException("User not found", HttpStatus.NOT_FOUND));

        if (target.getRole().getName().equals("OWNER")) {
            throw new BusinessException("Cannot remove the owner", HttpStatus.FORBIDDEN);
        }

        target.setStatus(CompanyUser.MemberStatus.REMOVED);
        companyUserRepository.save(target);
    }

    private String generateSlug(String name) {
        String slug = Normalizer.normalize(name, Normalizer.Form.NFD)
                .replaceAll("[^\\p{ASCII}]", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");

        String candidate = slug;
        int counter = 1;
        while (companyRepository.existsBySlug(candidate)) {
            candidate = slug + "-" + counter++;
        }
        return candidate;
    }
}
