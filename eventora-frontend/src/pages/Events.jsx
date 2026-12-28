
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { getAllEvents } from "../services/eventService";
import bookingService from "../services/bookingService";
import { useAuth } from "../context/AuthContext";

import "../css/Events.css";

function Events() {
    const { isAuthenticated } = useAuth();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const [bookingMessage, setBookingMessage] = useState("");
    const [bookingMessageType, setBookingMessageType] = useState("info");

    const [ticketQuantities, setTicketQuantities] = useState({});
    const [bookingInProgressId, setBookingInProgressId] = useState(null);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllEvents();

            setEvents(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const categories = useMemo(() => {
        const names = events
            .map((event) => event.categoryName || event.category?.name)
            .filter(Boolean);

        return ["All", ...new Set(names)];
    }, [events]);

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const title = (event.title || "").toLowerCase();
            const description = (event.description || "").toLowerCase();

            const category =
                event.categoryName || event.category?.name || "";

            const matchesSearch =
                title.includes(searchTerm.toLowerCase()) ||
                description.includes(searchTerm.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [events, searchTerm, selectedCategory]);

    const formatDate = (date) => {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    const getCategoryIcon = (category) => {
        const name = (category || "").toLowerCase();

        if (name.includes("tech")) return "💻";
        if (name.includes("music")) return "🎵";
        if (name.includes("business")) return "🚀";
        if (name.includes("sport")) return "🏆";
        if (name.includes("workshop")) return "📚";

        return "🎉";
    };

    // Update ticket quantity for an event
    const handleQuantityChange = (eventId, quantity) => {
        setTicketQuantities((previous) => ({
            ...previous,
            [eventId]: quantity
        }));
    };

    // Create booking using the backend API
    const handleBooking = async (event) => {
        const quantity = Number(ticketQuantities[event.id] || 1);

        if (!Number.isInteger(quantity) || quantity < 1) {
            setBookingMessageType("danger");
            setBookingMessage("Please select at least one ticket.");
            return;
        }

        if (
            event.availableSeats != null &&
            quantity > event.availableSeats
        ) {
            setBookingMessageType("danger");
            setBookingMessage(
                `Only ${event.availableSeats} seats are available.`
            );
            return;
        }

        try {
            setBookingInProgressId(event.id);
            setBookingMessage("");

            const response = await bookingService.createBooking({
                eventId: event.id,
                quantity: quantity
            });

            setBookingMessageType("success");

            setBookingMessage(
                `Booking successful! Booking ID: ${response.bookingId}. ` +
                `Event: ${response.eventTitle}. ` +
                `Tickets: ${response.quantity}. ` +
                `Total amount: ₹${response.totalAmount}.`
            );

            setTicketQuantities((previous) => ({
                ...previous,
                [event.id]: 1
            }));

            // Refresh event data to get updated available seats
            await fetchEvents();

        } catch (err) {
            const errorData = err.response?.data;

            const errorMessage =
                typeof errorData === "string"
                    ? errorData
                    : errorData?.message ||
                    errorData?.error ||
                    "Booking failed. Please try again.";

            setBookingMessageType("danger");
            setBookingMessage(errorMessage);

        } finally {
            setBookingInProgressId(null);
        }
    };

    return (
        <div className="events-page">

            {/* Events Banner */}
            <section className="events-banner">
                <div className="container">
                    <p>DISCOVER SOMETHING AMAZING</p>
                    <h1>Explore Events</h1>
                    <span>
                        Find events that inspire you, connect you and excite you.
                    </span>
                </div>
            </section>

            {/* Events Section */}
            <section className="all-events-section">
                <div className="container">

                    <div className="events-heading">
                        <div>
                            <p>FIND YOUR EXPERIENCE</p>
                            <h2>Upcoming Events</h2>
                        </div>

                        <span>
                            {filteredEvents.length} Events
                        </span>
                    </div>

                    {/* Search and Category Filter */}
                    <div className="events-filters">
                        <div className="search-box">
                            <span>🔍</span>

                            <input
                                type="text"
                                placeholder="Search events by title or description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <select
                            className="category-filter"
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value)
                            }
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category === "All"
                                        ? "All Categories"
                                        : category}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Booking Message */}
                    {bookingMessage && (
                        <div className={`alert alert-${bookingMessageType}`}>
                            {bookingMessage}

                            <button
                                className="btn-close float-end"
                                onClick={() => setBookingMessage("")}
                                aria-label="Close"
                            />
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="events-message">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            />
                            <h4>Loading events...</h4>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="events-message error-message">
                            <h4>Unable to load events</h4>
                            <p>{error}</p>

                            <button onClick={fetchEvents}>
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty Events */}
                    {!loading && !error && events.length === 0 && (
                        <div className="events-message">
                            <h4>No events available right now.</h4>
                            <p>Please check again later.</p>
                        </div>
                    )}

                    {/* No Search Results */}
                    {!loading &&
                        !error &&
                        events.length > 0 &&
                        filteredEvents.length === 0 && (
                            <div className="events-message">
                                <h4>No matching events found.</h4>
                                <p>Try another title or category.</p>

                                <button
                                    onClick={() => {
                                        setSearchTerm("");
                                        setSelectedCategory("All");
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}

                    {/* Event Cards */}
                    {!loading && !error && filteredEvents.length > 0 && (
                        <div className="row g-4">

                            {filteredEvents.map((event) => {
                                const category =
                                    event.categoryName ||
                                    event.category?.name ||
                                    "General";

                                const venue =
                                    event.venueName ||
                                    event.venue?.name ||
                                    "Venue not available";

                                const quantity =
                                    ticketQuantities[event.id] || 1;

                                return (
                                    <div
                                        className="col-md-6 col-lg-4"
                                        key={event.id}
                                    >
                                        <div className="explore-event-card">

                                            <div className="explore-event-image">
                                                <span>
                                                    {getCategoryIcon(category)}
                                                </span>
                                                <small>{category}</small>
                                            </div>

                                            <div className="explore-event-info">

                                                <span className="event-category">
                                                    {category}
                                                </span>

                                                <h3>{event.title}</h3>

                                                <p className="event-description">
                                                    {event.description ||
                                                        "Discover this exciting event."}
                                                </p>

                                                <div className="event-meta">
                                                    <p>
                                                        <span>📅</span>
                                                        {formatDate(event.eventDate)}
                                                    </p>

                                                    <p>
                                                        <span>📍</span>
                                                        {venue}
                                                    </p>

                                                    <p>
                                                        <span>🎟️</span>
                                                        {event.availableSeats ?? 0}
                                                        {" "}seats available
                                                    </p>
                                                </div>

                                                <div className="event-card-bottom">
                                                    <h4>
                                                        ₹
                                                        {Number(
                                                            event.ticketPrice || 0
                                                        ).toLocaleString("en-IN")}
                                                    </h4>
                                                </div>

                                                {isAuthenticated ? (
                                                    <>
                                                        <div className="mt-3">
                                                            <label
                                                                className="form-label fw-semibold"
                                                                htmlFor={`quantity-${event.id}`}
                                                            >
                                                                Number of tickets
                                                            </label>

                                                            <input
                                                                id={`quantity-${event.id}`}
                                                                type="number"
                                                                className="form-control"
                                                                min="1"
                                                                max={event.availableSeats ?? undefined}
                                                                value={quantity}
                                                                disabled={
                                                                    bookingInProgressId === event.id ||
                                                                    event.availableSeats === 0
                                                                }
                                                                onChange={(e) =>
                                                                    handleQuantityChange(
                                                                        event.id,
                                                                        e.target.value
                                                                    )
                                                                }
                                                            />
                                                        </div>

                                                        <button
                                                            className="event-details-btn w-100 mt-3"
                                                            disabled={
                                                                bookingInProgressId === event.id ||
                                                                event.availableSeats === 0
                                                            }
                                                            onClick={() =>
                                                                handleBooking(event)
                                                            }
                                                        >
                                                            {bookingInProgressId === event.id
                                                                ? "Booking..."
                                                                : event.availableSeats === 0
                                                                    ? "Sold Out"
                                                                    : "Book Now"}
                                                        </button>
                                                    </>
                                                ) : (
                                                    <Link
                                                        to="/login"
                                                        className="event-details-btn w-100 mt-3"
                                                    >
                                                        Login to Book
                                                    </Link>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="eventora-footer">
                <div className="container">
                    <h2>Eventora.</h2>

                    <p>
                        Discover events. Experience moments. Create memories.
                    </p>

                    <p>© 2026 Eventora. All rights reserved.</p>
                </div>
            </footer>

        </div>
    );
}

export default Events;
