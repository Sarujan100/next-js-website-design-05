import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/TestimonialAPI";
import { toast } from "react-toastify";

export const getTestimonials = createAsyncThunk(
  "testimonial/getTestimonials",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getTestimonials();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching testimonials",
      );
    }
  },
);

export const upsertTestimonial = createAsyncThunk(
  "testimonial/upsertTestimonial",
  async (testimonialData, { rejectWithValue }) => {
    try {
      const res = await API.upsertTestimonial(testimonialData);
      toast.success("Testimonial saved successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving testimonial";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getTestimonialById = createAsyncThunk(
  "testimonial/getTestimonialById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getTestimonialById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching testimonial details",
      );
    }
  },
);

export const updateTestimonial = createAsyncThunk(
  "testimonial/updateTestimonial",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateTestimonial(id, data);
      toast.success("Testimonial updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating testimonial";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteTestimonial = createAsyncThunk(
  "testimonial/deleteTestimonial",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteTestimonial(id);
      toast.success("Testimonial deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting testimonial";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const testimonialSlice = createSlice({
  name: "testimonial",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearTestimonialError: (state) => {
      state.error = null;
    },
    clearSelectedTestimonial: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getTestimonials
      .addCase(getTestimonials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTestimonials.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertTestimonial
      .addCase(upsertTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getTestimonialById
      .addCase(getTestimonialById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTestimonialById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getTestimonialById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateTestimonial
      .addCase(updateTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteTestimonial
      .addCase(deleteTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTestimonialError, clearSelectedTestimonial } = testimonialSlice.actions;
export default testimonialSlice.reducer;
