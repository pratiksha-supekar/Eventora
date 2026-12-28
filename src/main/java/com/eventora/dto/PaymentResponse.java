
package com.eventora.dto;

import com.eventora.entity.enums.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(

        Long paymentId,
        Long bookingId,
        BigDecimal amount,
        PaymentStatus status,
        String paymentMethod,
        String transactionId,
        LocalDateTime paymentDate

) {}
