import API from "./baseApi";

export const getFeatureCards = () => API.get("/featureCard");

export const upsertFeatureCard = (data) => API.post("/featureCard", data);

export const getFeatureCardById = (id) => API.get(`/featureCard/${id}`);

export const updateFeatureCard = (id, data) => API.put(`/featureCard/${id}`, data);

export const deleteFeatureCard = (id) => API.delete(`/featureCard/${id}`);
