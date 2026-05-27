import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/GridCardAPI";
import { toast } from "react-toastify";

export const getGridCards = createAsyncThunk(
  "gridCard/getGridCards",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getGridCards();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching grid cards",
      );
    }
  },
);

export const upsertGridCard = createAsyncThunk(
  "gridCard/upsertGridCard",
  async (cardData, { rejectWithValue }) => {
    try {
      const res = await API.upsertGridCard(cardData);
      toast.success("Grid card saved successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving grid card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getGridCardById = createAsyncThunk(
  "gridCard/getGridCardById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getGridCardById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching grid card details",
      );
    }
  },
);

export const updateGridCard = createAsyncThunk(
  "gridCard/updateGridCard",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateGridCard(id, data);
      toast.success("Grid card updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating grid card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteGridCard = createAsyncThunk(
  "gridCard/deleteGridCard",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteGridCard(id);
      toast.success("Grid card deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting grid card";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const gridCardSlice = createSlice({
  name: "gridCard",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearGridCardError: (state) => {
      state.error = null;
    },
    clearSelectedGridCard: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getGridCards
      .addCase(getGridCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGridCards.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getGridCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertGridCard
      .addCase(upsertGridCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertGridCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertGridCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getGridCardById
      .addCase(getGridCardById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGridCardById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getGridCardById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateGridCard
      .addCase(updateGridCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateGridCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateGridCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteGridCard
      .addCase(deleteGridCard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteGridCard.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteGridCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearGridCardError, clearSelectedGridCard } = gridCardSlice.actions;
export default gridCardSlice.reducer;
