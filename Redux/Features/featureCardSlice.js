import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/FeatureCardAPI";
import { toast } from "react-toastify";

export const getFeatureCards = createAsyncThunk(
  "featureCard/getFeatureCards",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getFeatureCards();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching feature cards",
      );
    }
  },
);

export const upsertFeatureCard = createAsyncThunk(
  "featureCard/upsertFeatureCard",
  async (cardData, { rejectWithValue }) => {
    try {
      const res = await API.upsertFeatureCard(cardData);
      toast.success("Feature card saved successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving feature card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getFeatureCardById = createAsyncThunk(
  "featureCard/getFeatureCardById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getFeatureCardById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching feature card details",
      );
    }
  },
);

export const updateFeatureCard = createAsyncThunk(
  "featureCard/updateFeatureCard",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateFeatureCard(id, data);
      toast.success("Feature card updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating feature card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteFeatureCard = createAsyncThunk(
  "featureCard/deleteFeatureCard",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteFeatureCard(id);
      toast.success("Feature card deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting feature card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const featureCardSlice = createSlice({
  name: "featureCard",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearFeatureCardError: (state) => {
      state.error = null;
    },
    clearSelectedFeatureCard: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getFeatureCards
      .addCase(getFeatureCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFeatureCards.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getFeatureCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertFeatureCard
      .addCase(upsertFeatureCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertFeatureCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertFeatureCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getFeatureCardById
      .addCase(getFeatureCardById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFeatureCardById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getFeatureCardById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateFeatureCard
      .addCase(updateFeatureCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFeatureCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateFeatureCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteFeatureCard
      .addCase(deleteFeatureCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFeatureCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteFeatureCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFeatureCardError, clearSelectedFeatureCard } = featureCardSlice.actions;
export default featureCardSlice.reducer;
