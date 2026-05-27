import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/HeroAPI";
import { toast } from "react-toastify";

export const getHero = createAsyncThunk(
  "hero/getHero",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getHero();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching hero info",
      );
    }
  },
);

export const upsertHero = createAsyncThunk(
  "hero/upsertHero",
  async (heroData, { rejectWithValue }) => {
    try {
      const res = await API.upsertHero(heroData);
      toast.success("Hero updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving hero info";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getHeroById = createAsyncThunk(
  "hero/getHeroById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getHeroById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching hero details",
      );
    }
  },
);

export const updateHero = createAsyncThunk(
  "hero/updateHero",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateHero(id, data);
      toast.success("Hero updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating hero";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteHero = createAsyncThunk(
  "hero/deleteHero",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteHero(id);
      toast.success("Hero deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting hero";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const heroSlice = createSlice({
  name: "hero",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearHeroError: (state) => {
      state.error = null;
    },
    clearSelectedHero: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getHero
      .addCase(getHero.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHero.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getHero.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertHero
      .addCase(upsertHero.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertHero.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertHero.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getHeroById
      .addCase(getHeroById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHeroById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getHeroById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateHero
      .addCase(updateHero.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateHero.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateHero.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteHero
      .addCase(deleteHero.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteHero.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteHero.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearHeroError, clearSelectedHero } = heroSlice.actions;
export default heroSlice.reducer;
