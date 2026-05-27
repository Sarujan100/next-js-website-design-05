import API from "./baseApi";

export const getHero = () => API.get("/hero");

export const upsertHero = (data) => API.post("/hero", data);

export const getHeroById = (id) => API.get(`/hero/${id}`);

export const updateHero = (id, data) => API.put(`/hero/${id}`, data);

export const deleteHero = (id) => API.delete(`/hero/${id}`);
