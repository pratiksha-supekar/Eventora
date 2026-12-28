
import { useEffect, useState } from "react";
import adminService from "../services/adminService";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await adminService.getAllUsers();
            setUsers(data);
        } catch (err) {
            console.error("Users error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load users."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredUsers = users.filter((user) =>
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.role?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid py-4 px-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <h2 className="fw-bold">Manage Users</h2>
                    <p className="text-muted mb-0">
                        View all registered Eventora users.
                    </p>
                </div>

                <button
                    className="btn btn-outline-primary"
                    onClick={fetchUsers}
                >
                    Refresh Users
                </button>
            </div>

            {/* User Statistics */}

            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">
                                Total Users
                            </p>
                            <h3 className="fw-bold mb-0">
                                {users.length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">
                                Admins
                            </p>
                            <h3 className="fw-bold text-primary mb-0">
                                {users.filter(
                                    (user) => user.role === "ADMIN"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">
                                Organizers
                            </p>
                            <h3 className="fw-bold text-success mb-0">
                                {users.filter(
                                    (user) => user.role === "ORGANIZER"
                                ).length}
                            </h3>
                        </div>
                    </div>
                </div>

            </div>

            {/* Search */}

            <div className="card border-0 shadow-sm">
                <div className="card-header bg-dark text-white py-3">
                    <h5 className="mb-0">
                        Registered Users
                    </h5>
                </div>

                <div className="card-body">

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by name, email or role..."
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
                            <p className="mt-2">Loading users...</p>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="text-center text-muted py-4">
                            No users found.
                        </div>
                    ) : (
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">
                                <tr>
                                    <th>User ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                                </thead>

                                <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id}>

                                        <td>{user.id}</td>

                                        <td className="fw-semibold">
                                            {user.name}
                                        </td>

                                        <td>{user.email}</td>

                                        <td>
                                                <span
                                                    className={`badge ${
                                                        user.role === "ADMIN"
                                                            ? "bg-primary"
                                                            : user.role === "ORGANIZER"
                                                                ? "bg-success"
                                                                : "bg-secondary"
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>
                                        </td>

                                    </tr>
                                ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                    {!loading && (
                        <p className="text-muted small mb-0">
                            Showing {filteredUsers.length} of {users.length} users.
                        </p>
                    )}

                </div>
            </div>

        </div>
    );
}

export default ManageUsers;
