
import { useEffect, useState } from "react";
import adminEventService from "../services/adminEventService";

function ManageEvents() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [editingId, setEditingId] = useState(null);

    const emptyForm = {
        title: "",
        description: "",
        eventDate: "",
        ticketPrice: "",
        totalSeats: "",
        organizerId: "",
        categoryId: "",
        venueId: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await adminEventService.getAllEvents();
            setEvents(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load events."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const eventData = {
            title: formData.title.trim(),
            description: formData.description,
            eventDate: formData.eventDate,
            ticketPrice: Number(formData.ticketPrice),
            totalSeats: Number(formData.totalSeats),
            organizerId: Number(formData.organizerId),
            categoryId: formData.categoryId
                ? Number(formData.categoryId)
                : null,
            venueId: formData.venueId
                ? Number(formData.venueId)
                : null
        };

        if (
            !eventData.title ||
            !eventData.eventDate ||
            !formData.ticketPrice ||
            !formData.totalSeats ||
            !formData.organizerId
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        if (
            eventData.ticketPrice < 0 ||
            eventData.totalSeats < 1 ||
            eventData.organizerId < 1
        ) {
            setError("Please enter valid numeric values.");
            return;
        }

        try {
            setSaving(true);

            if (editingId) {
                await adminEventService.updateEvent(
                    editingId,
                    eventData
                );

                setSuccess("Event updated successfully!");
            } else {
                await adminEventService.createEvent(eventData);

                setSuccess("Event created successfully!");
            }

            resetForm();
            await fetchEvents();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to save event. Please check your details."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (event) => {
        setEditingId(event.id);

        setFormData({
            title: event.title || "",
            description: event.description || "",
            eventDate: event.eventDate
                ? event.eventDate.slice(0, 16)
                : "",
            ticketPrice: event.ticketPrice ?? "",
            totalSeats: "",
            organizerId: "",
            categoryId: "",
            venueId: ""
        });

        setSuccess("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await adminEventService.deleteEvent(id);

            setSuccess("Event deleted successfully!");

            await fetchEvents();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete event."
            );
        }
    };

    return (
        <div className="container-fluid py-4 px-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Manage Events</h2>
                    <p className="text-muted mb-0">
                        Create, update and manage Eventora events.
                    </p>
                </div>

                <button
                    className="btn btn-outline-primary"
                    onClick={fetchEvents}
                >
                    Refresh Events
                </button>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            {/* Add / Edit Event Form */}

            <div className="card border-0 shadow-sm mb-5">
                <div className="card-header bg-dark text-white py-3">
                    <h5 className="mb-0">
                        {editingId ? "Edit Event" : "Add New Event"}
                    </h5>
                </div>

                <div className="card-body p-4">

                    <form onSubmit={handleSubmit}>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">
                                    Event Title *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    className="form-control"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Event Date and Time *
                                </label>

                                <input
                                    type="datetime-local"
                                    name="eventDate"
                                    className="form-control"
                                    value={formData.eventDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="3"
                                    value={formData.description}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">
                                    Ticket Price *
                                </label>

                                <input
                                    type="number"
                                    name="ticketPrice"
                                    className="form-control"
                                    min="0"
                                    step="0.01"
                                    value={formData.ticketPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">
                                    Total Seats *
                                </label>

                                <input
                                    type="number"
                                    name="totalSeats"
                                    className="form-control"
                                    min="1"
                                    value={formData.totalSeats}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">
                                    Organizer ID *
                                </label>

                                <input
                                    type="number"
                                    name="organizerId"
                                    className="form-control"
                                    min="1"
                                    value={formData.organizerId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Category ID (Optional)
                                </label>

                                <input
                                    type="number"
                                    name="categoryId"
                                    className="form-control"
                                    min="1"
                                    value={formData.categoryId}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">
                                    Venue ID (Optional)
                                </label>

                                <input
                                    type="number"
                                    name="venueId"
                                    className="form-control"
                                    min="1"
                                    value={formData.venueId}
                                    onChange={handleChange}
                                />
                            </div>

                        </div>

                        <div className="mt-4 d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Event"
                                        : "Create Event"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={resetForm}
                                >
                                    Cancel Edit
                                </button>
                            )}

                        </div>

                    </form>
                </div>
            </div>

            {/* Events Table */}

            <div className="card border-0 shadow-sm">
                <div className="card-header bg-dark text-white py-3">
                    <h5 className="mb-0">
                        All Events ({events.length})
                    </h5>
                </div>

                <div className="card-body">

                    {loading ? (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-2">Loading events...</p>
                        </div>
                    ) : events.length === 0 ? (
                        <p className="text-center text-muted py-4">
                            No events available.
                        </p>
                    ) : (
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Event</th>
                                    <th>Date</th>
                                    <th>Category</th>
                                    <th>Venue</th>
                                    <th>Price</th>
                                    <th>Available Seats</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>

                                <tbody>
                                {events.map((event) => (
                                    <tr key={event.id}>

                                        <td>{event.id}</td>

                                        <td>
                                            <strong>{event.title}</strong>
                                            <div className="small text-muted">
                                                {event.description}
                                            </div>
                                        </td>

                                        <td>
                                            {event.eventDate
                                                ? new Date(event.eventDate).toLocaleString()
                                                : "N/A"}
                                        </td>

                                        <td>
                                            {event.categoryName || "N/A"}
                                        </td>

                                        <td>
                                            {event.venueName || "N/A"}
                                        </td>

                                        <td>
                                            ₹{event.ticketPrice}
                                        </td>

                                        <td>
                                            {event.availableSeats}
                                        </td>

                                        <td>
                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => handleEdit(event)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(event.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>
            </div>

        </div>
    );
}

export default ManageEvents;
