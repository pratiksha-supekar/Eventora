
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import bookingService from "../services/bookingService";
import paymentService from "../services/paymentService";

function Payment() {
    const { bookingId } = useParams();
    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState("UPI");
    const [simulateFailure, setSimulateFailure] = useState(false);

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState("");
    const [paymentResult, setPaymentResult] = useState(null);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                setLoading(true);

                const data =
                    await bookingService.getBookingById(bookingId);

                setBooking(data);

                if (data.paymentStatus === "PAID") {
                    setError("This booking has already been paid.");
                }

                if (data.bookingStatus === "CANCELLED") {
                    setError("This booking has been cancelled.");
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load booking details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBooking();
    }, [bookingId]);

    const handlePayment = async (e) => {
        e.preventDefault();

        try {
            setProcessing(true);
            setError("");

            const response = await paymentService.processPayment(
                bookingId,
                {
                    paymentMethod,
                    simulateFailure
                }
            );

            setPaymentResult(response);

        } catch (err) {
            const errorData = err.response?.data;

            setError(
                typeof errorData === "string"
                    ? errorData
                    : errorData?.message ||
                    errorData?.error ||
                    "Payment could not be processed."
            );
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                Loading payment details...
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error || "Booking not found."}
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/my-bookings")}
                >
                    Back to My Bookings
                </button>
            </div>
        );
    }

    const paymentSuccessful =
        paymentResult?.status === "PAID";

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">

                    <div className="card shadow">
                        <div className="card-body p-4">

                            {!paymentResult ? (
                                <>
                                    <h2 className="fw-bold mb-4">
                                        Eventora Payment
                                    </h2>

                                    <h5>{booking.eventTitle}</h5>

                                    <p>
                                        Booking ID: {booking.bookingId}
                                    </p>

                                    <p>
                                        Tickets: {booking.quantity}
                                    </p>

                                    <h3 className="text-primary mb-4">
                                        Amount: ₹{booking.totalAmount}
                                    </h3>

                                    {error && (
                                        <div className="alert alert-danger">
                                            {error}
                                        </div>
                                    )}

                                    {booking.paymentStatus !== "PAID" &&
                                        booking.bookingStatus !== "CANCELLED" && (
                                            <form onSubmit={handlePayment}>
                                                <label className="form-label fw-semibold">
                                                    Select Payment Method
                                                </label>

                                                <select
                                                    className="form-select mb-3"
                                                    value={paymentMethod}
                                                    onChange={(e) =>
                                                        setPaymentMethod(e.target.value)
                                                    }
                                                >
                                                    <option value="UPI">UPI</option>
                                                    <option value="CARD">Card</option>
                                                    <option value="NET_BANKING">
                                                        Net Banking
                                                    </option>
                                                </select>

                                                <div className="form-check mb-4">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        id="simulateFailure"
                                                        checked={simulateFailure}
                                                        onChange={(e) =>
                                                            setSimulateFailure(
                                                                e.target.checked
                                                            )
                                                        }
                                                    />

                                                    <label
                                                        className="form-check-label"
                                                        htmlFor="simulateFailure"
                                                    >
                                                        Simulate payment failure (testing only)
                                                    </label>
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="btn btn-success w-100"
                                                    disabled={processing}
                                                >
                                                    {processing
                                                        ? "Processing..."
                                                        : "Confirm Payment"}
                                                </button>
                                            </form>
                                        )}

                                    <button
                                        className="btn btn-outline-secondary w-100 mt-3"
                                        onClick={() =>
                                            navigate("/my-bookings")
                                        }
                                    >
                                        Back to My Bookings
                                    </button>
                                </>
                            ) : (
                                <>
                                    <h2 className="fw-bold mb-3">
                                        {paymentSuccessful
                                            ? "Payment Successful!"
                                            : "Payment Failed"}
                                    </h2>

                                    <div className={`alert ${
                                        paymentSuccessful
                                            ? "alert-success"
                                            : "alert-danger"
                                    }`}>
                                        Payment Status: {paymentResult.status}
                                    </div>

                                    <p>
                                        <strong>Payment ID:</strong>{" "}
                                        {paymentResult.paymentId}
                                    </p>

                                    <p>
                                        <strong>Booking ID:</strong>{" "}
                                        {paymentResult.bookingId}
                                    </p>

                                    <p>
                                        <strong>Amount:</strong>{" "}
                                        ₹{paymentResult.amount}
                                    </p>

                                    <p>
                                        <strong>Payment Method:</strong>{" "}
                                        {paymentResult.paymentMethod}
                                    </p>

                                    <p>
                                        <strong>Transaction ID:</strong>{" "}
                                        {paymentResult.transactionId || "N/A"}
                                    </p>

                                    <p>
                                        <strong>Payment Date:</strong>{" "}
                                        {paymentResult.paymentDate
                                            ? new Date(
                                                paymentResult.paymentDate
                                            ).toLocaleString("en-IN")
                                            : "N/A"}
                                    </p>

                                    <button
                                        className="btn btn-primary w-100 mt-3"
                                        onClick={() =>
                                            navigate("/my-bookings")
                                        }
                                    >
                                        Go to My Bookings
                                    </button>
                                </>
                            )}

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Payment;
