
package com.eventora.service.impl;

import com.eventora.dto.BookingRequest;
import com.eventora.dto.BookingResponse;

import com.eventora.entity.Booking;
import com.eventora.entity.Event;
import com.eventora.entity.User;

import com.eventora.entity.enums.BookingStatus;
import com.eventora.entity.enums.PaymentStatus;

import com.eventora.repository.BookingRepository;
import com.eventora.repository.EventRepository;
import com.eventora.repository.UserRepository;

import com.eventora.service.BookingService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public BookingServiceImpl(
            BookingRepository bookingRepository,
            EventRepository eventRepository,
            UserRepository userRepository) {

        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public BookingResponse createBooking(
            Long userId, BookingRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Event event = eventRepository.findByIdForUpdate(
                        request.eventId())
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        if (event.getStatus() !=
                com.eventora.entity.enums.EventStatus.UPCOMING) {
            throw new IllegalStateException(
                    "This event is not available for booking");
        }

        if (event.getEventDate().isBefore(
                java.time.LocalDateTime.now())) {
            throw new IllegalStateException(
                    "Event date has already passed");
        }

        if (event.getAvailableSeats() < request.quantity()) {
            throw new IllegalStateException(
                    "Not enough seats available");
        }

        BigDecimal totalAmount = event.getTicketPrice()
                .multiply(BigDecimal.valueOf(request.quantity()));

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setEvent(event);
        booking.setQuantity(request.quantity());
        booking.setTotalAmount(totalAmount);

        // Simulated payment: booking remains pending.
        booking.setStatus(BookingStatus.PENDING);
        booking.setPaymentStatus(PaymentStatus.PENDING);

        event.setAvailableSeats(
                event.getAvailableSeats() - request.quantity());

        Event savedEvent = eventRepository.save(event);
        Booking savedBooking = bookingRepository.save(booking);

        return mapToResponse(savedBooking);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingResponse> getUserBookings(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(
            Long bookingId, Long userId) {

        Booking booking = bookingRepository
                .findByIdAndUserId(bookingId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        return mapToResponse(booking);
    }

    @Override
    @Transactional
    public void cancelBooking(Long bookingId, Long userId) {

        Booking booking = bookingRepository
                .findByIdAndUserId(bookingId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new IllegalStateException(
                    "Booking is already cancelled");
        }

        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            throw new IllegalStateException(
                    "Paid booking requires refund processing");
        }

        booking.setStatus(BookingStatus.CANCELLED);

        Event event = eventRepository.findByIdForUpdate(
                        booking.getEvent().getId())
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        event.setAvailableSeats(
                event.getAvailableSeats() + booking.getQuantity());

        eventRepository.save(event);
        bookingRepository.save(booking);
    }

    private BookingResponse mapToResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getEvent().getTitle(),
                booking.getQuantity(),
                booking.getTotalAmount(),
                booking.getStatus().name(),
                booking.getPaymentStatus().name(),
                booking.getBookingDate()
        );
    }
}
