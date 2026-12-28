
import { useEffect, useState } from "react";

import organizerApplicationService from "../services/organizerApplicationService";
import "../css/OrganizerApplications.css";

function ManageOrganizerApplications() {

    const [applications, setApplications] = useState([]);
    const [organizers, setOrganizers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const [applicationsResponse, organizersResponse] =
                await Promise.all([
                    organizerApplicationService.getPendingApplications(),
                    organizerApplicationService.getApprovedOrganizers()
                ]);

            setApplications(applicationsResponse.data);
            setOrganizers(organizersResponse.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load organizer information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    const handleReview = async (id, approved) => {

        const adminRemarks = window.prompt(
            "Enter remarks for this application:",
            approved
                ? "Application approved. Welcome to Eventora!"
                : "Your application was not approved."
        );

        if (adminRemarks === null) {
            return;
        }

        try {
            setError("");
            setMessage("");

            await organizerApplicationService.reviewApplication(id, {
                approved,
                adminRemarks
            });

            setMessage(
                approved
                    ? "Organizer application approved successfully."
                    : "Organizer application rejected successfully."
            );

            await loadApplications();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to review application."
            );
        }
    };

    return (
        <div className="organizer-page">

            <div className="organizer-header">
                <h1>Manage Organizers</h1>

                <p>
                    Review organizer applications and manage
                    approved organizers.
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

            {loading ? (
                <div className="organizer-card">
                    <p>Loading organizer information...</p>
                </div>
            ) : (
                <>
                    {/* PENDING APPLICATIONS */}

                    <div className="organizer-card">

                        <h2>
                            Pending Applications ({applications.length})
                        </h2>

                        {applications.length === 0 ? (
                            <p>No pending organizer applications found.</p>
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

                                        <span className="application-status pending">
                                            PENDING
                                        </span>

                                    </div>

                                    <p>
                                        <strong>Name:</strong>{" "}
                                        {application.applicantName}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {application.applicantEmail}
                                    </p>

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

                                    <div className="application-actions">

                                        <button
                                            className="approve-button"
                                            onClick={() =>
                                                handleReview(application.id, true)
                                            }
                                        >
                                            Approve
                                        </button>

                                        <button
                                            className="reject-button"
                                            onClick={() =>
                                                handleReview(application.id, false)
                                            }
                                        >
                                            Reject
                                        </button>

                                    </div>

                                </div>
                            ))
                        )}

                    </div>

                    {/* APPROVED ORGANIZERS */}

                    <div className="organizer-card mt-4">

                        <h2>
                            Approved Organizers ({organizers.length})
                        </h2>

                        {organizers.length === 0 ? (
                            <p>
                                No approved organizers found yet.
                            </p>
                        ) : (
                            organizers.map((organizer) => (

                                <div
                                    className="application-item"
                                    key={organizer.id}
                                >

                                    <div className="application-top">

                                        <h3>
                                            {organizer.name}
                                        </h3>

                                        <span className="application-status approved">
                                            ORGANIZER
                                        </span>

                                    </div>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {organizer.email}
                                    </p>

                                    <p>
                                        <strong>User ID:</strong>{" "}
                                        {organizer.id}
                                    </p>

                                </div>
                            ))
                        )}

                    </div>

                </>
            )}

            <button
                className="refresh-button mt-4"
                onClick={() => {
                    setMessage("");
                    loadApplications();
                }}
                disabled={loading}
            >
                Refresh Organizer Information
            </button>

        </div>
    );
}

export default ManageOrganizerApplications;
