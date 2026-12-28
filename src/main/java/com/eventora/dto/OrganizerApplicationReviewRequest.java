package com.eventora.dto;

import jakarta.validation.constraints.Size;

public record OrganizerApplicationReviewRequest(

        boolean approved,

        @Size(max = 500, message = "Remarks cannot exceed 500 characters")
        String adminRemarks

) {}