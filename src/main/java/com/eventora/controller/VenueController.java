
package com.eventora.controller;

import com.eventora.entity.Venue;
import com.eventora.repository.VenueRepository;
import com.eventora.repository.EventRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/venues")
public class VenueController {

    private final VenueRepository venueRepository;
    private final EventRepository eventRepository;

    public VenueController(
            VenueRepository venueRepository,
            EventRepository eventRepository) {
        this.venueRepository = venueRepository;
        this.eventRepository = eventRepository;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Venue> createVenue(
            @Valid @RequestBody VenueRequest request) {

        Venue venue = new Venue();
        venue.setName(request.name());
        venue.setAddress(request.address());
        venue.setCity(request.city());
        venue.setCapacity(request.capacity());
        venue.setDescription(request.description());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(venueRepository.save(venue));
    }

    @GetMapping
    public ResponseEntity<List<Venue>> getAllVenues() {
        return ResponseEntity.ok(venueRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Venue> getVenueById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                venueRepository.findById(id)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Venue not found"))
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Venue> updateVenue(
            @PathVariable Long id,
            @Valid @RequestBody VenueRequest request) {

        Venue venue = venueRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Venue not found"));

        venue.setName(request.name());
        venue.setAddress(request.address());
        venue.setCity(request.city());
        venue.setCapacity(request.capacity());
        venue.setDescription(request.description());

        return ResponseEntity.ok(venueRepository.save(venue));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteVenue(
            @PathVariable Long id) {

        Venue venue = venueRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Venue not found"));

        if (eventRepository.existsByVenueId(id)) {
            throw new IllegalStateException(
                    "Cannot delete a venue assigned to an event");
        }

        venueRepository.delete(venue);
        return ResponseEntity.noContent().build();
    }

    public record VenueRequest(
            @NotBlank String name,
            @NotBlank String address,
            String city,
            @Min(1) Integer capacity,
            String description
    ) {}
}
