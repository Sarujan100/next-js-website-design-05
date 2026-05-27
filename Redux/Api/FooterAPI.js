import API from "./baseApi";

export const getFooters = () => API.get("/footer");

export const upsertFooter = (data) => API.post("/footer", data);

export const getFooterById = (id) => API.get(`/footer/${id}`);

export const updateFooter = (id, data) => API.put(`/footer/${id}`, data);

export const deleteFooter = (id) => API.delete(`/footer/${id}`);
