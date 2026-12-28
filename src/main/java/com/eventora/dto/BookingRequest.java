
package com.eventora.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record BookingRequest(

        @NotNull(message = "Event ID is required")
        Long eventId,

        @NotNull(message = "Quantity is required")
        @Min(value = 1, message = "Minimum one ticket required")
        Integer quantity

) {}
