import api from "./api";

const createRequest = async (requestData) => {
  const response = await api.post("/requests", requestData);
  return response.data;
};

const getMyRequests = async () => {
  const response = await api.get("/requests");
  return response.data;
};

const updateRequestStatus = async (requestId, status) => {
  const response = await api.put(`/requests/${requestId}`, { status });
  return response.data;
};

// NEW
const cancelRequest = async (requestId) => {
  const response = await api.delete(`/requests/${requestId}`);
  return response.data;
};

const requestService = {
  createRequest,
  getMyRequests,
  updateRequestStatus,
  cancelRequest, // <-- add this
};

export default requestService;