package com.eventora.service;

import com.eventora.dto.BookingRequest;
import com.eventora.dto.BookingResponse;

import java.util.List;

public interface BookingService {

    BookingResponse createBooking(
            Long userId, BookingRequest request);

    List<BookingResponse> getUserBookings(Long userId);

    BookingResponse getBookingById(
            Long bookingId, Long userId);

    void cancelBooking(Long bookingId, Long userId);
}