package com.eventora.repository;

import com.eventora.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import com.eventora.entity.Event;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByTitleContainingIgnoreCase(String title);

    List<Event> findByStatus(
            com.eventora.entity.enums.EventStatus status
    );


    boolean existsByCategoryId(Long categoryId);

    boolean existsByVenueId(Long venueId);


    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT e FROM Event e WHERE e.id = :id")
    Optional<Event> findByIdForUpdate(@Param("id") Long id);

    List<Event> findByCategoryId(Long categoryId);

    List<Event> findByVenueId(Long venueId);


}