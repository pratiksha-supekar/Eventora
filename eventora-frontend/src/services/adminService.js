import api from "./api";

const getDashboard = async () => {
    const response = await api.get("/admin/dashboard");
    return response.data;
};

const getAllUsers = async () => {
    const response = await api.get("/admin/users");
    return response.data;
};

const getAllBookings = async () => {
    const response = await api.get("/admin/bookings");
    return response.data;
};

const adminService = {
    getDashboard,
    getAllUsers,
    getAllBookings
};

export default adminService;