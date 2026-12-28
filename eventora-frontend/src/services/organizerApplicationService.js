
import api from "./api";

const applyForOrganizer = (data) => {
    return api.post("/organizer-applications", data);
};

const getMyApplications = () => {
    return api.get("/organizer-applications/my");
};

const getPendingApplications = () => {
    return api.get("/admin/organizer-applications");
};

const getApprovedOrganizers = () => {
    return api.get("/admin/organizers");
};

const reviewApplication = (id, data) => {
    return api.put(`/admin/organizer-applications/${id}/review`, data);
};

const organizerApplicationService = {
    applyForOrganizer,
    getMyApplications,
    getPendingApplications,
    getApprovedOrganizers,
    reviewApplication
};

export default organizerApplicationService;
