package com.saas.billing.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class CheckoutRequest {

    @NotNull
    private UUID companyId;

    @NotNull
    private UUID planId;

    private String gateway = "STRIPE"; // STRIPE or MERCADOPAGO
}
