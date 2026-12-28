
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import adminService from "../services/adminService";
import adminManagementService from "../services/adminManagementService";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [adminData, setAdminData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [creating, setCreating] = useState(false);
    const [adminMessage, setAdminMessage] = useState("");
    const [adminError, setAdminError] = useState("");

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await adminService.getDashboard();
            setDashboard(data);

        } catch (err) {
            console.error("Dashboard error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard statistics."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleAdminChange = (e) => {
        const { name, value } = e.target;

        setAdminData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleCreateAdmin = async (e) => {
        e.preventDefault();

        setAdminMessage("");
        setAdminError("");

        if (adminData.name.trim().length === 0) {
            setAdminError("Please enter admin name.");
            return;
        }

        if (adminData.password.length < 8) {
            setAdminError("Password must contain at least 8 characters.");
            return;
        }

        if (adminData.password !== adminData.confirmPassword) {
            setAdminError("Passwords do not match.");
            return;
        }

        try {
            setCreating(true);

            const response = await adminManagementService.createAdmin({
                name: adminData.name.trim(),
                email: adminData.email.trim(),
                password: adminData.password
            });

            setAdminMessage(
                response.data.message ||
                "Admin account created successfully."
            );

            setAdminData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

            await fetchDashboard();

        } catch (err) {
            setAdminError(
                err.response?.data?.message ||
                "Unable to create admin account. Please try again."
            );
        } finally {
            setCreating(false);
        }
    };

    if (loading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>

                <button
                    className="btn btn-primary"
                    onClick={fetchDashboard}
                >
                    Try Again
                </button>
            </div>
        );
    }

    const statistics = [
        {
            title: "Total Users",
            value: dashboard.totalUsers,
            color: "primary",
            icon: "bi-people-fill"
        },
        {
            title: "Total Events",
            value: dashboard.totalEvents,
            color: "success",
            icon: "bi-calendar-event-fill"
        },
        {
            title: "Total Bookings",
            value: dashboard.totalBookings,
            color: "warning",
            icon: "bi-ticket-perforated-fill"
        },
        {
            title: "Total Categories",
            value: dashboard.totalCategories,
            color: "info",
            icon: "bi-grid-fill"
        },
        {
            title: "Total Venues",
            value: dashboard.totalVenues,
            color: "danger",
            icon: "bi-geo-alt-fill"
        }
    ];

    const managementLinks = [
        {
            title: "Manage Events",
            description: "Create and manage platform events.",
            path: "/admin/events",
            icon: "bi-calendar-event"
        },
        {
            title: "Manage Users",
            description: "View and manage registered users.",
            path: "/admin/users",
            icon: "bi-people"
        },
        {
            title: "Manage Bookings",
            description: "View and manage event bookings.",
            path: "/admin/bookings",
            icon: "bi-ticket-perforated"
        },
        {
            title: "Manage Categories",
            description: "Add and manage event categories.",
            path: "/admin/categories",
            icon: "bi-grid"
        },
        {
            title: "Manage Venues",
            description: "Add and manage event venues.",
            path: "/admin/venues",
            icon: "bi-geo-alt"
        },
        {
            title: "Organizer Applications",
            description: "Review organizer applications.",
            path: "/admin/organizer-applications",
            icon: "bi-person-check"
        }
    ];

    return (
        <div className="container-fluid py-4 px-4">

            <h2 className="fw-bold mb-2">
                Admin Dashboard
            </h2>

            <p className="text-muted mb-4">
                Welcome to Eventora Administration.
                Here's an overview of your platform.
            </p>

            {/* STATISTICS */}

            <h4 className="fw-bold mb-3">
                Platform Statistics
            </h4>

            <div className="row g-4 mb-5">

                {statistics.map((item, index) => (
                    <div
                        className="col-12 col-sm-6 col-lg-4 col-xl-3"
                        key={index}
                    >
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>
                                        <p className="text-muted mb-2">
                                            {item.title}
                                        </p>

                                        <h2 className="fw-bold mb-0">
                                            {item.value}
                                        </h2>
                                    </div>

                                    <div className={`bg-${item.color} bg-opacity-10 text-${item.color} rounded-circle p-3`}>
                                        <i className={`${item.icon} fs-3`}></i>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* MANAGEMENT OPTIONS */}

            <h4 className="fw-bold mb-3">
                Management Options
            </h4>

            <div className="row g-4 mb-5">

                {managementLinks.map((item, index) => (
                    <div
                        className="col-12 col-sm-6 col-lg-4"
                        key={index}
                    >
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4">

                                <div className="mb-3 text-primary">
                                    <i className={`${item.icon} fs-2`}></i>
                                </div>

                                <h5 className="fw-bold">
                                    {item.title}
                                </h5>

                                <p className="text-muted">
                                    {item.description}
                                </p>

                                <Link
                                    to={item.path}
                                    className="btn btn-outline-primary"
                                >
                                    Open
                                </Link>

                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* CREATE ADMIN */}

            <div className="row justify-content-center">
                <div className="col-12 col-lg-8">

                    <div className="card border-0 shadow-sm">

                        <div className="card-header bg-dark text-white p-3">
                            <h4 className="mb-0">
                                <i className="bi bi-person-plus-fill me-2"></i>
                                Create New Admin
                            </h4>
                        </div>

                        <div className="card-body p-4">

                            <p className="text-muted">
                                Create another administrator account
                                to help manage Eventora.
                            </p>

                            {adminMessage && (
                                <div className="alert alert-success">
                                    {adminMessage}
                                </div>
                            )}

                            {adminError && (
                                <div className="alert alert-danger">
                                    {adminError}
                                </div>
                            )}

                            <form onSubmit={handleCreateAdmin}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Admin Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter admin name"
                                        value={adminData.name}
                                        onChange={handleAdminChange}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter admin email"
                                        value={adminData.email}
                                        onChange={handleAdminChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Minimum 8 characters"
                                        value={adminData.password}
                                        onChange={handleAdminChange}
                                        minLength={8}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        className="form-control"
                                        placeholder="Re-enter password"
                                        value={adminData.confirmPassword}
                                        onChange={handleAdminChange}
                                        minLength={8}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={creating}
                                >
                                    {creating
                                        ? "Creating Admin..."
                                        : "Create Admin Account"}
                                </button>

                            </form>

                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default AdminDashboard;
