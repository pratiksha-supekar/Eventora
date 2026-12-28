
package com.eventora.dto;

public record AdminCreationResponse(
        Long id,
        String name,
        String email,
        String role,
        String message
) {}
