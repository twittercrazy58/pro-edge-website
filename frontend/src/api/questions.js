import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Include token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const searchTopics = async (subject = "", q = "") => {
  const res = await API.get(`/topics/search`, {
    params: { subject, q }
  });
  return res.data;
};

export const createTopic = async (data) => {
  const res = await API.post(`/topics`, data);
  return res.data;
};

export const getTopics = async (subject) => {
  const res = await API.get(`/topics`, { params: { subject } });
  return res.data;
};


// CRUD
export const createQuestion = (formData) =>
  API.post("/questions", formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data",
    }
  });


export const getQuestions = () => API.get("/questions");
export const deleteQuestion = (id) => API.delete(`/questions/${id}`);
export const updateQuestion = (id, data) => API.put(`/questions/${id}`, data);

