package com.eventora.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OrganizerApplicationRequest(

        @NotBlank(message = "Please explain why you want to become an organizer")
        @Size(max = 500, message = "Reason cannot exceed 500 characters")
        String reason

) {}