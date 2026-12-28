package com.eventora.dto;

import java.time.LocalDateTime;

public record OrganizerApplicationResponse(

        Long id,
        String applicantName,
        String applicantEmail,
        String reason,
        String status,
        LocalDateTime appliedAt,
        LocalDateTime reviewedAt,
        String adminRemarks

) {}