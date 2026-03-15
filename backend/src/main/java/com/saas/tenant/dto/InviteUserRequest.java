package com.saas.tenant.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InviteUserRequest {

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String roleName;
}
