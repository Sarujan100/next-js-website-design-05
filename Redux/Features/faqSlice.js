import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/FaqAPI";
import { toast } from "react-toastify";

export const getFAQs = createAsyncThunk(
  "faq/getFAQs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getFAQs();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching FAQs",
      );
    }
  },
);

export const upsertFAQ = createAsyncThunk(
  "faq/upsertFAQ",
  async (faqData, { rejectWithValue }) => {
    try {
      const res = await API.upsertFAQ(faqData);
      toast.success("FAQ saved successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving FAQ";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getFAQById = createAsyncThunk(
  "faq/getFAQById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getFAQById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching FAQ details",
      );
    }
  },
);

export const updateFAQ = createAsyncThunk(
  "faq/updateFAQ",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateFAQ(id, data);
      toast.success("FAQ updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating FAQ";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteFAQ = createAsyncThunk(
  "faq/deleteFAQ",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteFAQ(id);
      toast.success("FAQ deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting FAQ";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const faqSlice = createSlice({
  name: "faq",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearFaqError: (state) => {
      state.error = null;
    },
    clearSelectedFaq: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getFAQs
      .addCase(getFAQs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFAQs.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getFAQs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertFAQ
      .addCase(upsertFAQ.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertFAQ.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertFAQ.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getFAQById
      .addCase(getFAQById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFAQById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getFAQById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateFAQ
      .addCase(updateFAQ.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFAQ.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateFAQ.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteFAQ
      .addCase(deleteFAQ.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFAQ.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteFAQ.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFaqError, clearSelectedFaq } = faqSlice.actions;
export default faqSlice.reducer;
