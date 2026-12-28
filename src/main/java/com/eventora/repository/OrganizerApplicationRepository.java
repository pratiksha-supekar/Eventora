package com.eventora.repository;

import com.eventora.entity.OrganizerApplication;
import com.eventora.entity.User;
import com.eventora.entity.enums.OrganizerApplicationStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.Optional;

public interface OrganizerApplicationRepository
        extends JpaRepository<OrganizerApplication, Long> {

    List<OrganizerApplication> findByStatus(
            OrganizerApplicationStatus status);

    List<OrganizerApplication> findByUserOrderByAppliedAtDesc(User user);

    Optional<OrganizerApplication> findByUserAndStatus(
            User user,
            OrganizerApplicationStatus status);

    boolean existsByUserAndStatus(
            User user,
            OrganizerApplicationStatus status);
}