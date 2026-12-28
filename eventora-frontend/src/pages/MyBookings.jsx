
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import bookingService from "../services/bookingService";

function MyBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await bookingService.getMyBookings();
            setBookings(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your bookings."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmed) return;

        try {
            setCancellingId(bookingId);
            setMessage("");
            setError("");

            const response =
                await bookingService.cancelBooking(bookingId);

            setMessage(
                typeof response === "string"
                    ? response
                    : "Booking cancelled successfully."
            );

            await fetchBookings();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to cancel this booking."
            );
        } finally {
            setCancellingId(null);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                Loading your bookings...
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="fw-bold mb-4">My Bookings</h2>

            {message && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {bookings.length === 0 ? (
                <div className="alert alert-info">
                    You have not booked any events yet.
                </div>
            ) : (
                <div className="row g-4">
                    {bookings.map((booking) => {
                        const paymentPending =
                            booking.paymentStatus === "PENDING" ||
                            booking.paymentStatus === "FAILED";

                        const bookingActive =
                            booking.bookingStatus !== "CANCELLED";

                        return (
                            <div
                                className="col-md-6 col-lg-4"
                                key={booking.bookingId}
                            >
                                <div className="card h-100 shadow-sm">
                                    <div className="card-body">
                                        <h5 className="fw-bold">
                                            {booking.eventTitle}
                                        </h5>

                                        <p>
                                            <strong>Booking ID:</strong>{" "}
                                            {booking.bookingId}
                                        </p>

                                        <p>
                                            <strong>Tickets:</strong>{" "}
                                            {booking.quantity}
                                        </p>

                                        <p>
                                            <strong>Total:</strong>{" "}
                                            ₹{booking.totalAmount}
                                        </p>

                                        <p>
                                            <strong>Booking Date:</strong>{" "}
                                            {booking.bookingDate
                                                ? new Date(
                                                    booking.bookingDate
                                                ).toLocaleString("en-IN")
                                                : "N/A"}
                                        </p>

                                        <p>
                                            <strong>Booking Status:</strong>{" "}
                                            <span className="badge bg-primary">
                                                {booking.bookingStatus}
                                            </span>
                                        </p>

                                        <p>
                                            <strong>Payment Status:</strong>{" "}
                                            <span className={`badge ${
                                                booking.paymentStatus === "PAID"
                                                    ? "bg-success"
                                                    : booking.paymentStatus === "FAILED"
                                                        ? "bg-danger"
                                                        : "bg-warning text-dark"
                                            }`}>
                                                {booking.paymentStatus}
                                            </span>
                                        </p>

                                        {bookingActive && paymentPending && (
                                            <button
                                                className="btn btn-success w-100 mb-2"
                                                onClick={() =>
                                                    navigate(
                                                        `/payment/${booking.bookingId}`
                                                    )
                                                }
                                            >
                                                Pay Now
                                            </button>
                                        )}

                                        {bookingActive && (
                                            <button
                                                className="btn btn-outline-danger w-100"
                                                disabled={
                                                    cancellingId === booking.bookingId
                                                }
                                                onClick={() =>
                                                    handleCancel(booking.bookingId)
                                                }
                                            >
                                                {cancellingId === booking.bookingId
                                                    ? "Cancelling..."
                                                    : "Cancel Booking"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default MyBookings;
