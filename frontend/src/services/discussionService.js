import api from "./api";

const getDiscussions = async () => {
  const response = await api.get("/discussions");
  return response.data;
};

const createDiscussion = async (discussionData) => {
  const response = await api.post("/discussions", discussionData);
  return response.data;
};

// NEW
const addReply = async (discussionId, text) => {
  const response = await api.post(
    `/discussions/${discussionId}/reply`,
    { text }
  );
  return response.data;
};

const discussionService = {
  getDiscussions,
  createDiscussion,
  addReply, // NEW
};

export default discussionService;