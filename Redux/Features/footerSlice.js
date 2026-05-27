import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/FooterAPI";
import { toast } from "react-toastify";

export const getFooters = createAsyncThunk(
  "footer/getFooters",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getFooters();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching footer info",
      );
    }
  },
);

export const upsertFooter = createAsyncThunk(
  "footer/upsertFooter",
  async (footerData, { rejectWithValue }) => {
    try {
      const res = await API.upsertFooter(footerData);
      toast.success("Footer updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving footer info";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getFooterById = createAsyncThunk(
  "footer/getFooterById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getFooterById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching footer details",
      );
    }
  },
);

export const updateFooter = createAsyncThunk(
  "footer/updateFooter",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateFooter(id, data);
      toast.success("Footer updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating footer";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteFooter = createAsyncThunk(
  "footer/deleteFooter",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteFooter(id);
      toast.success("Footer deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting footer";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const footerSlice = createSlice({
  name: "footer",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearFooterError: (state) => {
      state.error = null;
    },
    clearSelectedFooter: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getFooters
      .addCase(getFooters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFooters.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getFooters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertFooter
      .addCase(upsertFooter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertFooter.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertFooter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getFooterById
      .addCase(getFooterById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFooterById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getFooterById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateFooter
      .addCase(updateFooter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFooter.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateFooter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteFooter
      .addCase(deleteFooter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFooter.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteFooter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFooterError, clearSelectedFooter } = footerSlice.actions;
export default footerSlice.reducer;
