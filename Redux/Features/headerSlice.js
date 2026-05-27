import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/HeaderAPI";
import { toast } from "react-toastify";

export const getHeader = createAsyncThunk(
  "header/getHeader",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.getHeader();
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching header info",
      );
    }
  },
);

export const upsertHeader = createAsyncThunk(
  "header/upsertHeader",
  async (headerData, { rejectWithValue }) => {
    try {
      const res = await API.upsertHeader(headerData);
      toast.success("Header updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error saving header info";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const getHeaderById = createAsyncThunk(
  "header/getHeaderById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.getHeaderById(id);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Error fetching header details",
      );
    }
  },
);

export const updateHeader = createAsyncThunk(
  "header/updateHeader",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.updateHeader(id, data);
      toast.success("Header updated successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error updating header";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

export const deleteHeader = createAsyncThunk(
  "header/deleteHeader",
  async (id, { rejectWithValue }) => {
    try {
      const res = await API.deleteHeader(id);
      toast.success("Header deleted successfully!");
      return id;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error deleting header";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const headerSlice = createSlice({
  name: "header",
  initialState: {
    loading: false,
    list: [],
    selected: null,
    error: null,
    message: null,
  },
  reducers: {
    clearHeaderError: (state) => {
      state.error = null;
    },
    clearSelectedHeader: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getHeader
      .addCase(getHeader.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHeader.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload?.data)
          ? action.payload.data
          : action.payload?.data
          ? [action.payload.data]
          : [];
      })
      .addCase(getHeader.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // upsertHeader
      .addCase(upsertHeader.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upsertHeader.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(upsertHeader.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // getHeaderById
      .addCase(getHeaderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHeaderById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(getHeaderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // updateHeader
      .addCase(updateHeader.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateHeader.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload?.data || null;
      })
      .addCase(updateHeader.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // deleteHeader
      .addCase(deleteHeader.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteHeader.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = null;
        state.list = state.list.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteHeader.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearHeaderError, clearSelectedHeader } = headerSlice.actions;
export default headerSlice.reducer;
