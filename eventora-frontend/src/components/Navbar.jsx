
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../css/Navbar.css";

function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

            <Link className="navbar-brand fw-bold" to="/">
                Eventora
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#eventoraNavbar"
                aria-controls="eventoraNavbar"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div
                className="collapse navbar-collapse"
                id="eventoraNavbar"
            >
                <div className="navbar-nav ms-auto align-items-lg-center">

                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    <Link className="nav-link" to="/events">
                        Events
                    </Link>

                    {!isAuthenticated ? (
                        <>
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>

                            <Link className="nav-link" to="/register">
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link className="nav-link" to="/my-bookings">
                                My Bookings
                            </Link>

                            {user?.role === "USER" && (
                                <Link
                                    className="nav-link text-info"
                                    to="/organizer-applications"
                                >
                                    Become an Organizer
                                </Link>
                            )}

                            {user?.role === "ORGANIZER" && (
                                <>
                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/events"
                                    >
                                        Manage Events
                                    </Link>

                                    <Link
                                        className="nav-link text-info"
                                        to="/organizer-applications"
                                    >
                                        My Application
                                    </Link>
                                </>
                            )}

                            {user?.role === "ADMIN" && (
                                <>
                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin"
                                    >
                                        Admin Dashboard
                                    </Link>

                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/events"
                                    >
                                        Manage Events
                                    </Link>

                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/users"
                                    >
                                        Manage Users
                                    </Link>

                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/bookings"
                                    >
                                        Manage Bookings
                                    </Link>

                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/categories"
                                    >
                                        Manage Categories
                                    </Link>

                                    <Link
                                        className="nav-link text-warning"
                                        to="/admin/venues"
                                    >
                                        Manage Venues
                                    </Link>

                                    <Link
                                        className="nav-link text-info"
                                        to="/admin/organizer-applications"
                                    >
                                        Organizer Applications
                                    </Link>
                                </>
                            )}

                            <span className="nav-link text-white">
                                {user?.email}
                                {" "}
                                <span className="badge bg-secondary">
                                    {user?.role}
                                </span>
                            </span>

                            <button
                                className="btn btn-outline-light btn-sm ms-lg-3"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
