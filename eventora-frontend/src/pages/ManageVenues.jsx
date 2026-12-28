
import { useEffect, useState } from "react";
import venueService from "../services/venueService";

function ManageVenues() {
    const [venues, setVenues] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        address: "",
        city: "",
        capacity: "",
        description: ""
    });

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadVenues = async () => {
        try {
            setLoading(true);
            const data = await venueService.getAllVenues();
            setVenues(data);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load venues."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadVenues();
    }, []);

    const resetForm = () => {
        setFormData({
            name: "",
            address: "",
            city: "",
            capacity: "",
            description: ""
        });
        setEditingId(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!formData.name.trim() || !formData.address.trim()) {
            setError("Venue name and address are required.");
            return;
        }

        if (
            formData.capacity !== "" &&
            (!Number.isInteger(Number(formData.capacity)) ||
                Number(formData.capacity) < 1)
        ) {
            setError("Capacity must be a positive whole number.");
            return;
        }

        const venueData = {
            name: formData.name.trim(),
            address: formData.address.trim(),
            city: formData.city.trim() || null,
            capacity:
                formData.capacity === ""
                    ? null
                    : Number(formData.capacity),
            description: formData.description.trim() || null
        };

        try {
            if (editingId) {
                await venueService.updateVenue(editingId, venueData);
                setMessage("Venue updated successfully!");
            } else {
                await venueService.createVenue(venueData);
                setMessage("Venue created successfully!");
            }

            resetForm();
            await loadVenues();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Something went wrong. Please try again."
            );
        }
    };

    const handleEdit = (venue) => {
        setEditingId(venue.id);

        setFormData({
            name: venue.name || "",
            address: venue.address || "",
            city: venue.city || "",
            capacity: venue.capacity ?? "",
            description: venue.description || ""
        });

        setMessage("");
        setError("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this venue?"
        );

        if (!confirmed) return;

        setMessage("");
        setError("");

        try {
            await venueService.deleteVenue(id);
            setMessage("Venue deleted successfully!");
            await loadVenues();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to delete venue. It may be assigned to an event."
            );
        }
    };

    return (
        <div className="container mt-4 mb-5">
            <h2 className="mb-4">Manage Venues</h2>

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-dark text-white">
                    {editingId ? "Update Venue" : "Add New Venue"}
                </div>

                <div className="card-body">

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

                    <form onSubmit={handleSubmit}>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Venue Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter venue name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    City
                                </label>

                                <input
                                    type="text"
                                    name="city"
                                    className="form-control"
                                    placeholder="Enter city"
                                    value={formData.city}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Address
                            </label>

                            <input
                                type="text"
                                name="address"
                                className="form-control"
                                placeholder="Enter venue address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Capacity
                            </label>

                            <input
                                type="number"
                                name="capacity"
                                className="form-control"
                                placeholder="Enter seating capacity"
                                min="1"
                                step="1"
                                value={formData.capacity}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                name="description"
                                className="form-control"
                                rows="3"
                                placeholder="Enter venue description"
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                        >
                            {editingId ? "Update Venue" : "Add Venue"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}

                    </form>
                </div>
            </div>

            <div className="card shadow-sm">
                <div className="card-header bg-dark text-white">
                    Venue List ({venues.length})
                </div>

                <div className="card-body">

                    {loading ? (
                        <p>Loading venues...</p>
                    ) : venues.length === 0 ? (
                        <p>No venues found.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-bordered table-hover align-middle">

                                <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Address</th>
                                    <th>City</th>
                                    <th>Capacity</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>

                                <tbody>
                                {venues.map((venue) => (
                                    <tr key={venue.id}>
                                        <td>{venue.id}</td>
                                        <td>{venue.name}</td>
                                        <td>{venue.address}</td>
                                        <td>{venue.city || "-"}</td>
                                        <td>{venue.capacity ?? "-"}</td>
                                        <td>{venue.description || "-"}</td>

                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    handleEdit(venue)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(venue.id)
                                                }
                                            >
                                                Delete
                                            </button>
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

export default ManageVenues;
