package com.eventora.controller;

import com.eventora.dto.OrganizerApplicationRequest;
import com.eventora.dto.OrganizerApplicationResponse;
import com.eventora.service.OrganizerApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organizer-applications")
public class OrganizerApplicationController {

    private final OrganizerApplicationService applicationService;

    public OrganizerApplicationController(
            OrganizerApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public ResponseEntity<OrganizerApplicationResponse> apply(
            @Valid @RequestBody OrganizerApplicationRequest request,
            Authentication authentication) {

        OrganizerApplicationResponse response =
                applicationService.apply(
                        authentication.getName(),
                        request
                );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<OrganizerApplicationResponse>> getMyApplications(
            Authentication authentication) {

        return ResponseEntity.ok(
                applicationService.getMyApplications(
                        authentication.getName()
                )
        );
    }
}