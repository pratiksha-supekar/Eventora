
package com.eventora.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CreateEventRequest(

        @NotBlank(message = "Title is required")
        String title,

        String description,

        @NotNull(message = "Event date is required")
        @Future(message = "Event date must be in the future")
        LocalDateTime eventDate,

        @NotNull
        @DecimalMin("0.0")
        BigDecimal ticketPrice,

        @NotNull
        @Min(1)
        Integer totalSeats,

        @NotNull
        Long organizerId,

        Long categoryId,

        Long venueId

) {}
