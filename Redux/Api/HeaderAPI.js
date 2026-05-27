import API from "./baseApi";

export const getHeader = () => API.get("/header");

export const upsertHeader = (data) => API.post("/header", data);

export const getHeaderById = (id) => API.get(`/header/${id}`);

export const updateHeader = (id, data) => API.put(`/header/${id}`, data);

export const deleteHeader = (id) => API.delete(`/header/${id}`);
