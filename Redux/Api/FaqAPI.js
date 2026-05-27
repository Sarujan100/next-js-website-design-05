import API from "./baseApi";

export const getFAQs = () => API.get("/faq");

export const upsertFAQ = (data) => API.post("/faq", data);

export const getFAQById = (id) => API.get(`/faq/${id}`);

export const updateFAQ = (id, data) => API.put(`/faq/${id}`, data);

export const deleteFAQ = (id) => API.delete(`/faq/${id}`);
