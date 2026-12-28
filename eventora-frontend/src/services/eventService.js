
import api from "./api";

export async function getAllEvents() {
    try {
        const response = await api.get("/events");
        return response.data;
    } catch (error) {
        console.error("Fetch events error:", error);

        throw new Error(
            error.response?.data?.message ||
            "Unable to fetch events from the server."
        );
    }
}
