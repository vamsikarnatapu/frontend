import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchComments, createComment, deleteComment } from './commentsAPI';

export const getComments = createAsyncThunk('comments/getAll', async (articleId, thunkAPI) => {
  try {
    return await fetchComments(articleId);
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const addComment = createAsyncThunk('comments/create', async ({ articleId, body, token }, thunkAPI) => {
  try {
    return await createComment({ articleId, body, token });
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const removeComment = createAsyncThunk('comments/delete', async ({ commentId, token }, thunkAPI) => {
  try {
    await deleteComment({ commentId, token });
    return commentId;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    comments: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearComments: (state) => {
      state.comments = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload;
      })
      .addCase(getComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.loading = false;
        state.comments.unshift(action.payload);
      })
      .addCase(addComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(removeComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeComment.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = state.comments.filter((c) => c._id !== action.payload);
      })
      .addCase(removeComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearComments } = commentsSlice.actions;
export default commentsSlice.reducer;
