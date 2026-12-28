
package com.eventora.service.impl;

import com.eventora.dto.PaymentRequest;
import com.eventora.dto.PaymentResponse;
import com.eventora.entity.Booking;
import com.eventora.entity.Payment;
import com.eventora.entity.enums.BookingStatus;
import com.eventora.entity.enums.PaymentStatus;
import com.eventora.repository.BookingRepository;
import com.eventora.repository.PaymentRepository;
import com.eventora.service.PaymentService;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentServiceImpl(
            PaymentRepository paymentRepository,
            BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    @Override
    @Transactional
    public PaymentResponse processPayment(
            Long bookingId,
            Long userId,
            PaymentRequest request) {

        // Find booking belonging to the logged-in user
        Booking booking = bookingRepository
                .findByIdAndUserId(bookingId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        // Do not allow payment for cancelled bookings
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new RuntimeException(
                    "Cannot pay for a cancelled booking");
        }

        // Do not allow payment again if already paid
        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            throw new RuntimeException(
                    "Payment already completed");
        }

        // Find existing payment or create a new one
        Payment payment = paymentRepository
                .findByBookingId(bookingId)
                .orElseGet(Payment::new);

        payment.setBooking(booking);
        payment.setAmount(booking.getTotalAmount());
        payment.setPaymentMethod(request.paymentMethod());
        payment.setPaymentDate(LocalDateTime.now());
        payment.setTransactionId(
                "MOCK-" + UUID.randomUUID());

        // Simulate payment success or failure
        if (request.simulateFailure()) {

            payment.setStatus(PaymentStatus.FAILED);
            booking.setPaymentStatus(PaymentStatus.FAILED);

        } else {

            payment.setStatus(PaymentStatus.PAID);
            booking.setPaymentStatus(PaymentStatus.PAID);
            booking.setStatus(BookingStatus.CONFIRMED);
        }

        Payment savedPayment = paymentRepository.save(payment);
        bookingRepository.save(booking);

        return new PaymentResponse(
                savedPayment.getId(),
                booking.getId(),
                savedPayment.getAmount(),
                savedPayment.getStatus(),
                savedPayment.getPaymentMethod(),
                savedPayment.getTransactionId(),
                savedPayment.getPaymentDate()
        );
    }
}
