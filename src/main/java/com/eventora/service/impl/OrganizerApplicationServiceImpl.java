package com.eventora.service.impl;

import com.eventora.dto.OrganizerApplicationRequest;
import com.eventora.dto.OrganizerApplicationResponse;
import com.eventora.entity.OrganizerApplication;
import com.eventora.entity.User;
import com.eventora.entity.enums.OrganizerApplicationStatus;
import com.eventora.entity.enums.UserRole;
import com.eventora.repository.OrganizerApplicationRepository;
import com.eventora.repository.UserRepository;
import com.eventora.service.OrganizerApplicationService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrganizerApplicationServiceImpl
        implements OrganizerApplicationService {

    private final OrganizerApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public OrganizerApplicationServiceImpl(
            OrganizerApplicationRepository applicationRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public OrganizerApplicationResponse apply(
            String email,
            OrganizerApplicationRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        if (user.getRole() != UserRole.USER) {
            throw new IllegalStateException(
                    "Only normal users can apply to become organizers");
        }

        if (applicationRepository.existsByUserAndStatus(
                user, OrganizerApplicationStatus.PENDING)) {

            throw new IllegalStateException(
                    "You already have a pending organizer application");
        }

        OrganizerApplication application = new OrganizerApplication();

        application.setUser(user);
        application.setReason(request.reason());
        application.setStatus(OrganizerApplicationStatus.PENDING);

        OrganizerApplication saved =
                applicationRepository.save(application);

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrganizerApplicationResponse> getMyApplications(
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return applicationRepository
                .findByUserOrderByAppliedAtDesc(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrganizerApplicationResponse> getPendingApplications() {

        return applicationRepository
                .findByStatus(OrganizerApplicationStatus.PENDING)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public OrganizerApplicationResponse reviewApplication(
            Long applicationId,
            boolean approved,
            String adminRemarks) {

        OrganizerApplication application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Organizer application not found"));

        if (application.getStatus()
                != OrganizerApplicationStatus.PENDING) {

            throw new IllegalStateException(
                    "This application has already been reviewed");
        }

        User applicant = application.getUser();

        if (approved) {

            if (applicant.getRole() != UserRole.USER) {
                throw new IllegalStateException(
                        "This user is not eligible for organizer approval");
            }

            applicant.setRole(UserRole.ORGANIZER);
            userRepository.save(applicant);

            application.setStatus(
                    OrganizerApplicationStatus.APPROVED);

        } else {

            application.setStatus(
                    OrganizerApplicationStatus.REJECTED);
        }

        application.setAdminRemarks(adminRemarks);
        application.setReviewedAt(LocalDateTime.now());

        OrganizerApplication saved =
                applicationRepository.save(application);

        return mapToResponse(saved);
    }

    private OrganizerApplicationResponse mapToResponse(
            OrganizerApplication application) {

        return new OrganizerApplicationResponse(
                application.getId(),
                application.getUser().getName(),
                application.getUser().getEmail(),
                application.getReason(),
                application.getStatus().name(),
                application.getAppliedAt(),
                application.getReviewedAt(),
                application.getAdminRemarks()
        );
    }
}