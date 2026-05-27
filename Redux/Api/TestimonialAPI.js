import API from "./baseApi";

export const getTestimonials = () => API.get("/testimonial");

export const upsertTestimonial = (data) => API.post("/testimonial", data);

export const getTestimonialById = (id) => API.get(`/testimonial/${id}`);

export const updateTestimonial = (id, data) => API.put(`/testimonial/${id}`, data);

export const deleteTestimonial = (id) => API.delete(`/testimonial/${id}`);
