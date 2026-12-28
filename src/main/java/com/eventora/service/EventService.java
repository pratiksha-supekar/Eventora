
package com.eventora.service;

import com.eventora.dto.CreateEventRequest;
import com.eventora.dto.EventResponse;

import java.util.List;

public interface EventService {

    EventResponse createEvent(CreateEventRequest request);

    List<EventResponse> getAllEvents();

    EventResponse getEventById(Long id);

    EventResponse updateEvent(Long id, CreateEventRequest request);

    void deleteEvent(Long id);

    List<EventResponse> searchEvents(String title);

    List<EventResponse> getEventsByCategory(Long categoryId);

    List<EventResponse> getEventsByVenue(Long venueId);
}
