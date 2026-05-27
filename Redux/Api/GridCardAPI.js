import API from "./baseApi";

export const getGridCards = () => API.get("/gridCard");

export const upsertGridCard = (data) => API.post("/gridCard", data);

export const getGridCardById = (id) => API.get(`/gridCard/${id}`);

export const updateGridCard = (id, data) => API.put(`/gridCard/${id}`, data);

export const deleteGridCard = (id) => API.delete(`/gridCard/${id}`);
