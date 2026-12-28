package com.eventora.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record BookingResponse(

        Long bookingId,
        String eventTitle,
        Integer quantity,
        BigDecimal totalAmount,
        String bookingStatus,
        String paymentStatus,
        LocalDateTime bookingDate

) {}