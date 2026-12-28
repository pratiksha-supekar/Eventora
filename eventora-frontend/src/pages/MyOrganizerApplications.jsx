
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import organizerApplicationService from "../services/organizerApplicationService";
import "../css/OrganizerApplications.css";

function MyOrganizerApplications() {

    const { user } = useAuth();

    const [applications, setApplications] = useState([]);
    const [reason, setReason] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadApplications = async () => {
        try {
            setLoading(true);

            const response =
                await organizerApplicationService.getMyApplications();

            setApplications(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your applications."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!reason.trim()) {
            setError("Please enter your reason.");
            return;
        }

        try {
            setSubmitting(true);

            await organizerApplicationService.applyForOrganizer({
                reason: reason.trim()
            });

            setMessage("Your organizer application was submitted successfully!");
            setReason("");

            await loadApplications();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to submit application."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const hasPendingApplication = applications.some(
        (application) => application.status === "PENDING"
    );

    const hasApprovedApplication = applications.some(
        (application) => application.status === "APPROVED"
    );

    return (
        <div className="organizer-page">

            <div className="organizer-header">
                <h1>Become an Event Organizer</h1>
                <p>
                    Apply to organize events, workshops and
                    networking sessions on Eventora.
                </p>
            </div>

            {message && (
                <div className="organizer-success">
                    {message}
                </div>
            )}

            {error && (
                <div className="organizer-error">
                    {error}
                </div>
            )}

            {user?.role === "USER" &&
                !hasPendingApplication &&
                !hasApprovedApplication && (

                    <div className="organizer-card">

                        <h2>Organizer Application</h2>

                        <form onSubmit={handleSubmit}>

                            <label htmlFor="reason">
                                Why do you want to become an organizer?
                            </label>

                            <textarea
                                id="reason"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Explain your interest and experience in organizing events..."
                                maxLength={500}
                                rows={5}
                                required
                            />

                            <small>
                                {reason.length}/500 characters
                            </small>

                            <button
                                type="submit"
                                disabled={submitting}
                            >
                                {submitting
                                    ? "Submitting..."
                                    : "Submit Application"}
                            </button>

                        </form>
                    </div>
                )}

            {loading ? (
                <p className="organizer-loading">
                    Loading applications...
                </p>
            ) : (
                <div className="organizer-card">

                    <h2>My Application History</h2>

                    {applications.length === 0 ? (
                        <p>You haven't submitted any applications yet.</p>
                    ) : (
                        applications.map((application) => (

                            <div
                                className="application-item"
                                key={application.id}
                            >

                                <div className="application-top">

                                    <h3>
                                        Application #{application.id}
                                    </h3>

                                    <span
                                        className={`application-status ${application.status.toLowerCase()}`}
                                    >
                                        {application.status}
                                    </span>

                                </div>

                                <p>
                                    <strong>Reason:</strong>{" "}
                                    {application.reason}
                                </p>

                                <p>
                                    <strong>Applied:</strong>{" "}
                                    {application.appliedAt
                                        ? new Date(application.appliedAt)
                                            .toLocaleString()
                                        : "N/A"}
                                </p>

                                {application.reviewedAt && (
                                    <p>
                                        <strong>Reviewed:</strong>{" "}
                                        {new Date(application.reviewedAt)
                                            .toLocaleString()}
                                    </p>
                                )}

                                {application.adminRemarks && (
                                    <p>
                                        <strong>Admin Remarks:</strong>{" "}
                                        {application.adminRemarks}
                                    </p>
                                )}

                            </div>
                        ))
                    )}

                </div>
            )}

            {hasPendingApplication && (
                <div className="organizer-info">
                    Your application is awaiting ADMIN approval.
                </div>
            )}

            {hasApprovedApplication && (
                <div className="organizer-success">
                    Congratulations! Your organizer application has been approved.
                    Please log in again if your current session still shows USER.
                </div>
            )}

        </div>
    );
}

export default MyOrganizerApplications;
