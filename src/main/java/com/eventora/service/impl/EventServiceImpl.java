
package com.eventora.service.impl;

import com.eventora.dto.CreateEventRequest;
import com.eventora.dto.EventResponse;
import com.eventora.entity.*;
import com.eventora.repository.*;
import com.eventora.service.EventService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final VenueRepository venueRepository;

    public EventServiceImpl(
            EventRepository eventRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            VenueRepository venueRepository) {

        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.venueRepository = venueRepository;
    }

    @Override
    public EventResponse createEvent(CreateEventRequest request) {

        Event event = new Event();

        event.setTitle(request.title());
        event.setDescription(request.description());
        event.setEventDate(request.eventDate());
        event.setTicketPrice(request.ticketPrice());
        event.setTotalSeats(request.totalSeats());
        event.setAvailableSeats(request.totalSeats());

        User organizer = userRepository.findById(request.organizerId())
                .orElseThrow(() ->
                        new RuntimeException("Organizer not found"));

        event.setOrganizer(organizer);

        if (request.categoryId() != null) {
            Category category = categoryRepository.findById(
                    request.categoryId()).orElseThrow(() ->
                    new RuntimeException("Category not found"));

            event.setCategory(category);
        }

        if (request.venueId() != null) {
            Venue venue = venueRepository.findById(
                    request.venueId()).orElseThrow(() ->
                    new RuntimeException("Venue not found"));

            event.setVenue(venue);
        }

        Event savedEvent = eventRepository.save(event);

        return mapToResponse(savedEvent);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EventResponse getEventById(Long id) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        return mapToResponse(event);
    }

    @Override
    public EventResponse updateEvent(
            Long id, CreateEventRequest request) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        if (request.totalSeats() < event.getTotalSeats()
                - event.getAvailableSeats()) {
            throw new IllegalArgumentException(
                    "Total seats cannot be less than already booked seats");
        }

        int bookedSeats = event.getTotalSeats() - event.getAvailableSeats();

        event.setTitle(request.title());
        event.setDescription(request.description());
        event.setEventDate(request.eventDate());
        event.setTicketPrice(request.ticketPrice());
        event.setTotalSeats(request.totalSeats());
        event.setAvailableSeats(request.totalSeats() - bookedSeats);

        if (request.categoryId() != null) {
            event.setCategory(categoryRepository.findById(
                    request.categoryId()).orElseThrow(() ->
                    new RuntimeException("Category not found")));
        }

        if (request.venueId() != null) {
            event.setVenue(venueRepository.findById(
                    request.venueId()).orElseThrow(() ->
                    new RuntimeException("Venue not found")));
        }

        return mapToResponse(eventRepository.save(event));
    }

    @Override
    public void deleteEvent(Long id) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        if (event.getAvailableSeats() != event.getTotalSeats()) {
            throw new IllegalStateException(
                    "Cannot delete an event with bookings");
        }

        eventRepository.delete(event);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> searchEvents(String title) {

        return eventRepository
                .findByTitleContainingIgnoreCase(title)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getEventsByCategory(Long categoryId) {

        return eventRepository.findByCategoryId(categoryId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private EventResponse mapToResponse(Event event) {

        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getEventDate(),
                event.getTicketPrice(),
                event.getAvailableSeats(),
                event.getCategory() != null
                        ? event.getCategory().getName() : null,
                event.getVenue() != null
                        ? event.getVenue().getName() : null
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getEventsByVenue(Long venueId) {

        return eventRepository.findByVenueId(venueId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }
}
