import { createSlice } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    currentPost: null,
    comments: [],
    loading: false,
    error: null,
    detailsLoading: false,
    detailsError: null,
  },
  reducers: {
    fetchPostsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccess(state, action) {
      state.loading = false;
      state.items = action.payload;
    },
    fetchPostsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPostDetailsStart(state) {
      state.detailsLoading = true;
      state.detailsError = null;
      state.currentPost = null;
      state.comments = [];
    },
    fetchPostDetailsSuccess(state, action) {
      state.detailsLoading = false;
      state.currentPost = action.payload.post;
      state.comments = action.payload.comments;
    },
    fetchPostDetailsFailure(state, action) {
      state.detailsLoading = false;
      state.detailsError = action.payload;
      state.currentPost = null;
      state.comments = [];
    },
    clearCurrentPost(state) {
      state.currentPost = null;
      state.comments = [];
    },
  },
});

export const {
  fetchPostsStart,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostDetailsStart,
  fetchPostDetailsSuccess,
  fetchPostDetailsFailure,
  clearCurrentPost,
} = postsSlice.actions;

export default postsSlice.reducer;

