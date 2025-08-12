import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchArticles,
  fetchArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  fetchUserArticles,
  fetchArticlesByTag,
  fetchAllTags,
} from './articlesAPI';

export const getArticles = createAsyncThunk('articles/getAll', async (_, thunkAPI) => {
  try {
    return await fetchArticles();
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const getArticle = createAsyncThunk('articles/getOne', async (id, thunkAPI) => {
  try {
    return await fetchArticle(id);
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const addArticle = createAsyncThunk('articles/create', async ({ title, body, token }, thunkAPI) => {
  try {
    return await createArticle({ title, body, token });
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const editArticle = createAsyncThunk('articles/update', async ({ id, title, body, token }, thunkAPI) => {
  try {
    return await updateArticle({ id, title, body, token });
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const removeArticle = createAsyncThunk('articles/delete', async ({ id, token }, thunkAPI) => {
  try {
    await deleteArticle({ id, token });
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const getUserArticles = createAsyncThunk('articles/getUserArticles', async (username, thunkAPI) => {
  try {
    return await fetchUserArticles(username);
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const getArticlesByTag = createAsyncThunk('articles/getByTag', async (tag, thunkAPI) => {
  try {
    return await fetchArticlesByTag(tag);
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const getAllTags = createAsyncThunk('articles/getAllTags', async (_, thunkAPI) => {
  try {
    return await fetchAllTags();
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const articlesSlice = createSlice({
  name: 'articles',
  initialState: {
    articles: [],
    currentArticle: null,
    tags: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload;
      })
      .addCase(getArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.currentArticle = action.payload;
      })
      .addCase(getArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.articles.unshift(action.payload);
      })
      .addCase(addArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(editArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = state.articles.map((a) => (a._id === action.payload._id ? action.payload : a));
        state.currentArticle = action.payload;
      })
      .addCase(editArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(removeArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = state.articles.filter((a) => a._id !== action.payload);
      })
      .addCase(removeArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getUserArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload;
      })
      .addCase(getUserArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getArticlesByTag.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticlesByTag.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload;
      })
      .addCase(getArticlesByTag.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllTags.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTags.fulfilled, (state, action) => {
        state.loading = false;
        state.tags = action.payload;
      })
      .addCase(getAllTags.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default articlesSlice.reducer;
