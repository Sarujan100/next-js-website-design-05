import API from "./baseApi";

export const getCTAs = () => API.get("/cta");

export const upsertCTA = (data) => API.post("/cta", data);

export const getCTAById = (id) => API.get(`/cta/${id}`);

export const updateCTA = (id, data) => API.put(`/cta/${id}`, data);

export const deleteCTA = (id) => API.delete(`/cta/${id}`);
