
import api from "./api";

const getAllEvents = async () => {
    const response = await api.get("/events");
    return response.data;
};

const createEvent = async (eventData) => {
    const response = await api.post("/events", eventData);
    return response.data;
};

const updateEvent = async (id, eventData) => {
    const response = await api.put(`/events/${id}`, eventData);
    return response.data;
};

const deleteEvent = async (id) => {
    const response = await api.delete(`/events/${id}`);
    return response.data;
};

const adminEventService = {
    getAllEvents,
    createEvent,
    updateEvent,
    deleteEvent
};

export default adminEventService;
