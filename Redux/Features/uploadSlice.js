import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as API from "../Api/UploadAPI";
import { toast } from "react-toastify";

export const uploadImage = createAsyncThunk(
  "upload/uploadImage",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.uploadImage(formData);
      toast.success("Image uploaded successfully!");
      return res.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Failed to upload image";
      toast.error(errMsg);
      return rejectWithValue(errMsg);
    }
  },
);

const uploadSlice = createSlice({
  name: "upload",
  initialState: {
    loading: false,
    fileData: null,
    error: null,
  },
  reducers: {
    clearUploadData: (state) => {
      state.fileData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadImage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadImage.fulfilled, (state, action) => {
        state.loading = false;
        state.fileData = action.payload?.data || null;
      })
      .addCase(uploadImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearUploadData } = uploadSlice.actions;
export default uploadSlice.reducer;
