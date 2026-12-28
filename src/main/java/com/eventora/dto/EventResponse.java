package com.eventora.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record EventResponse(

        Long id,
        String title,
        String description,
        LocalDateTime eventDate,
        BigDecimal ticketPrice,
        Integer availableSeats,
        String categoryName,
        String venueName

) {}