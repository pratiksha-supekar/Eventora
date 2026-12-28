
package com.eventora.controller;

import com.eventora.entity.Booking;
import com.eventora.entity.enums.UserRole;

import com.eventora.repository.UserRepository;
import com.eventora.repository.EventRepository;
import com.eventora.repository.BookingRepository;
import com.eventora.repository.CategoryRepository;
import com.eventora.repository.VenueRepository;

import com.eventora.dto.AdminCreationRequest;
import com.eventora.dto.AdminCreationResponse;
import com.eventora.service.AdminManagementService;

import com.eventora.dto.OrganizerApplicationResponse;
import com.eventora.dto.OrganizerApplicationReviewRequest;
import com.eventora.service.OrganizerApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;
    private final CategoryRepository categoryRepository;
    private final VenueRepository venueRepository;

    private final OrganizerApplicationService organizerApplicationService;
    private final AdminManagementService adminManagementService;

    public AdminController(
            UserRepository userRepository,
            EventRepository eventRepository,
            BookingRepository bookingRepository,
            CategoryRepository categoryRepository,
            VenueRepository venueRepository,
            OrganizerApplicationService organizerApplicationService,
            AdminManagementService adminManagementService) {

        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
        this.categoryRepository = categoryRepository;
        this.venueRepository = venueRepository;
        this.organizerApplicationService = organizerApplicationService;
        this.adminManagementService = adminManagementService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboard() {

        DashboardResponse dashboard = new DashboardResponse(
                userRepository.count(),
                eventRepository.count(),
                bookingRepository.count(),
                categoryRepository.count(),
                venueRepository.count()
        );

        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/bookings")
    @Transactional(readOnly = true)
    public ResponseEntity<List<AdminBookingResponse>> getAllBookings() {

        List<AdminBookingResponse> bookings = bookingRepository.findAll()
                .stream()
                .map(booking -> new AdminBookingResponse(
                        booking.getId(),
                        booking.getUser().getName(),
                        booking.getUser().getEmail(),
                        booking.getEvent().getTitle(),
                        booking.getQuantity(),
                        booking.getTotalAmount(),
                        booking.getStatus().name(),
                        booking.getPaymentStatus().name(),
                        booking.getBookingDate()))
                .toList();

        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/users")
    public ResponseEntity<List<AdminUserResponse>> getAllUsers() {

        List<AdminUserResponse> users = userRepository.findAll()
                .stream()
                .map(user -> new AdminUserResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole().name()
                ))
                .toList();

        return ResponseEntity.ok(users);
    }

    // Get all approved organizers
    @GetMapping("/organizers")
    public ResponseEntity<List<AdminUserResponse>> getAllOrganizers() {

        List<AdminUserResponse> organizers = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == UserRole.ORGANIZER)
                .map(user -> new AdminUserResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole().name()
                ))
                .toList();

        return ResponseEntity.ok(organizers);
    }

    @PostMapping("/create-admin")
    public ResponseEntity<AdminCreationResponse> createAdmin(
            @Valid @RequestBody AdminCreationRequest request) {

        AdminCreationResponse response =
                adminManagementService.createAdmin(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/organizer-applications")
    public ResponseEntity<List<OrganizerApplicationResponse>>
    getPendingOrganizerApplications() {

        return ResponseEntity.ok(
                organizerApplicationService.getPendingApplications()
        );
    }

    @PutMapping("/organizer-applications/{id}/review")
    public ResponseEntity<OrganizerApplicationResponse> reviewOrganizerApplication(
            @PathVariable Long id,
            @Valid @RequestBody OrganizerApplicationReviewRequest request) {

        OrganizerApplicationResponse response =
                organizerApplicationService.reviewApplication(
                        id,
                        request.approved(),
                        request.adminRemarks()
                );

        return ResponseEntity.ok(response);
    }

    public record DashboardResponse(
            long totalUsers,
            long totalEvents,
            long totalBookings,
            long totalCategories,
            long totalVenues
    ) {}

    public record AdminUserResponse(
            Long id,
            String name,
            String email,
            String role
    ) {}

    public record AdminBookingResponse(
            Long bookingId,
            String customerName,
            String customerEmail,
            String eventTitle,
            Integer quantity,
            java.math.BigDecimal totalAmount,
            String bookingStatus,
            String paymentStatus,
            java.time.LocalDateTime bookingDate
    ) {}
}
