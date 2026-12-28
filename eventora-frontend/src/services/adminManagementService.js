
import api from "./api";

const createAdmin = (data) => {
    return api.post("/admin/create-admin", data);
};

const adminManagementService = {
    createAdmin
};

export default adminManagementService;
