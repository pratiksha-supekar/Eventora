
import { useEffect, useState } from "react";
import adminService from "../services/adminService";

function ManageBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await adminService.getAllBookings();
            setBookings(data);
        } catch (err) {
            console.error("Bookings error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load bookings."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredBookings = bookings.filter((booking) =>
        booking.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        booking.customerEmail?.toLowerCase().includes(search.toLowerCase()) ||
        booking.eventTitle?.toLowerCase().includes(search.toLowerCase()) ||
        booking.bookingStatus?.toLowerCase().includes(search.toLowerCase()) ||
        booking.paymentStatus?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid py-4 px-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <h2 className="fw-bold">Manage Bookings</h2>
                    <p className="text-muted mb-0">
                        View and monitor all Eventora bookings.
                    </p>
                </div>

                <button
                    className="btn btn-outline-primary"
                    onClick={fetchBookings}
                >
                    Refresh Bookings
                </button>
            </div>

            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total Bookings</p>
                            <h3 className="fw-bold mb-0">
                                {bookings.length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Confirmed Bookings</p>
                            <h3 className="fw-bold text-success mb-0">
                                {bookings.filter(
                                    (b) => b.bookingStatus === "CONFIRMED"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Pending Payments</p>
                            <h3 className="fw-bold text-warning mb-0">
                                {bookings.filter(
                                    (b) => b.paymentStatus === "PENDING"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>

            </div>

            <div className="card border-0 shadow-sm">

                <div className="card-header bg-dark text-white py-3">
                    <h5 className="mb-0">All Bookings</h5>
                </div>

                <div className="card-body">

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by customer, email, event or status..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-2">Loading bookings...</p>
                        </div>
                    ) : filteredBookings.length === 0 ? (
                        <div className="text-center text-muted py-4">
                            No bookings found.
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">

                                <thead className="table-light">
                                <tr>
                                    <th>Booking ID</th>
                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Event</th>
                                    <th>Quantity</th>
                                    <th>Amount</th>
                                    <th>Booking Status</th>
                                    <th>Payment Status</th>
                                    <th>Booking Date</th>
                                </tr>
                                </thead>

                                <tbody>
                                {filteredBookings.map((booking) => (
                                    <tr key={booking.bookingId}>
                                        <td>{booking.bookingId}</td>
                                        <td className="fw-semibold">
                                            {booking.customerName}
                                        </td>
                                        <td>{booking.customerEmail}</td>
                                        <td>{booking.eventTitle}</td>
                                        <td>{booking.quantity}</td>
                                        <td>₹{booking.totalAmount}</td>
                                        <td>
                                                <span className={`badge ${
                                                    booking.bookingStatus === "CONFIRMED"
                                                        ? "bg-success"
                                                        : booking.bookingStatus === "CANCELLED"
                                                            ? "bg-danger"
                                                            : "bg-warning text-dark"
                                                }`}>
                                                    {booking.bookingStatus}
                                                </span>
                                        </td>
                                        <td>
                                                <span className={`badge ${
                                                    booking.paymentStatus === "PAID"
                                                        ? "bg-success"
                                                        : booking.paymentStatus === "FAILED"
                                                            ? "bg-danger"
                                                            : "bg-warning text-dark"
                                                }`}>
                                                    {booking.paymentStatus}
                                                </span>
                                        </td>
                                        <td>
                                            {booking.bookingDate
                                                ? new Date(
                                                    booking.bookingDate
                                                ).toLocaleString()
                                                : "-"}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>

                            </table>
                        </div>
                    )}

                    {!loading && (
                        <p className="text-muted small mb-0">
                            Showing {filteredBookings.length} of {bookings.length} bookings.
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default ManageBookings;
