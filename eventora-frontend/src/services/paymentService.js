
import api from "./api";

const processPayment = async (bookingId, paymentData) => {
    const response = await api.post(
        `/payments/${bookingId}`,
        paymentData
    );

    return response.data;
};

const paymentService = {
    processPayment
};

export default paymentService;
