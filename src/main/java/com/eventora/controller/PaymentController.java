
package com.eventora.controller;

import com.eventora.dto.PaymentRequest;
import com.eventora.dto.PaymentResponse;
import com.eventora.repository.UserRepository;
import com.eventora.service.PaymentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;
    private final UserRepository userRepository;

    public PaymentController(
            PaymentService paymentService,
            UserRepository userRepository) {

        this.paymentService = paymentService;
        this.userRepository = userRepository;
    }

    private Long getCurrentUserId(Authentication authentication) {

        UserDetails userDetails =
                (UserDetails) authentication.getPrincipal();

        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("User not found"))
                .getId();
    }

    @PostMapping("/{bookingId}")
    public ResponseEntity<PaymentResponse> processPayment(
            @PathVariable Long bookingId,
            @Valid @RequestBody PaymentRequest request,
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        PaymentResponse response =
                paymentService.processPayment(
                        bookingId, userId, request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }
}
