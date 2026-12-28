
package com.eventora.service;

import com.eventora.dto.PaymentRequest;
import com.eventora.dto.PaymentResponse;

public interface PaymentService {

    PaymentResponse processPayment(
            Long bookingId,
            Long userId,
            PaymentRequest request
    );
}
