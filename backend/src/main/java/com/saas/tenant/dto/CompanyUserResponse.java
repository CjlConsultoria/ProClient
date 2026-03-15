package com.saas.tenant.dto;

import com.saas.tenant.entity.CompanyUser;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyUserResponse {

    private UUID id;
    private UUID userId;
    private String userName;
    private String userEmail;
    private String roleName;
    private String status;
    private LocalDateTime joinedAt;
    private LocalDateTime invitedAt;

    public static CompanyUserResponse from(CompanyUser cu) {
        return CompanyUserResponse.builder()
                .id(cu.getId())
                .userId(cu.getUser().getId())
                .userName(cu.getUser().getName())
                .userEmail(cu.getUser().getEmail())
                .roleName(cu.getRole().getName())
                .status(cu.getStatus().name())
                .joinedAt(cu.getJoinedAt())
                .invitedAt(cu.getInvitedAt())
                .build();
    }
}
