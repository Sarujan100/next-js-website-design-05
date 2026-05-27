import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/CtaAPI";
import { toast } from "react-toastify";

export const getCTAs = createAsyncThunk(
  "cta/getCTAs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getCTAs();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching CTAs",
      );
    }
  },
);

export const upsertCTA = createAsyncThunk(
  "cta/upsertCTA",
  async (ctaData, { rejectWithValue }) => {
    try {
      const res = await API.upsertCTA(ctaData);
      toast.success("CTA saved successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving CTA";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getCTAById = createAsyncThunk(
  "cta/getCTAById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getCTAById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching CTA details",
      );
    }
  },
);

export const updateCTA = createAsyncThunk(
  "cta/updateCTA",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateCTA(id, data);
      toast.success("CTA updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating CTA";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteCTA = createAsyncThunk(
  "cta/deleteCTA",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteCTA(id);
      toast.success("CTA deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting CTA";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const ctaSlice = createSlice({
  name: "cta",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearCtaError: (state) => {
      state.error = null;
    },
    clearSelectedCta: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getCTAs
      .addCase(getCTAs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCTAs.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getCTAs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertCTA
      .addCase(upsertCTA.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertCTA.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertCTA.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getCTAById
      .addCase(getCTAById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCTAById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getCTAById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateCTA
      .addCase(updateCTA.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCTA.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateCTA.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteCTA
      .addCase(deleteCTA.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCTA.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteCTA.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCtaError, clearSelectedCta } = ctaSlice.actions;
export default ctaSlice.reducer;
