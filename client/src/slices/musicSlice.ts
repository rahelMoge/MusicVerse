import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Music, Genre, Artist, MusicFilters, Pagination } from '../types';
import { musicService } from '../services/api';

interface MusicState {
  music: Music[];
  trending: Music[];
  latest: Music[];
  genres: Genre[];
  artists: Artist[];
  currentMusic: Music | null;
  currentArtist: Artist | null;
  filters: MusicFilters;
  pagination: Pagination;
  isLoading: boolean;
  error: string | null;
}

const initialState: MusicState = {
  music: [],
  trending: [],
  latest: [],
  genres: [],
  artists: [],
  currentMusic: null,
  currentArtist: null,
  filters: {},
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  },
  isLoading: false,
  error: null,
};

// Async Thunks
export const fetchMusic = createAsyncThunk(
  'music/fetchMusic',
  async (params: MusicFilters & { page?: number; limit?: number }, { rejectWithValue }) => {
    try {
      const response = await musicService.getAll(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch music');
    }
  }
);

export const fetchTrending = createAsyncThunk(
  'music/fetchTrending',
  async (limit: number = 10, { rejectWithValue }) => {
    try {
      const response = await musicService.getTrending(limit);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch trending');
    }
  }
);

export const fetchLatest = createAsyncThunk(
  'music/fetchLatest',
  async (limit: number = 8, { rejectWithValue }) => {
    try {
      const response = await musicService.getLatest(limit);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch latest');
    }
  }
);

export const fetchGenres = createAsyncThunk(
  'music/fetchGenres',
  async (_, { rejectWithValue }) => {
    try {
      const response = await musicService.getGenres();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch genres');
    }
  }
);

export const fetchArtists = createAsyncThunk(
  'music/fetchArtists',
  async (params: { page?: number; limit?: number; search?: string }, { rejectWithValue }) => {
    try {
      const response = await musicService.getArtists(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch artists');
    }
  }
);

export const fetchMusicById = createAsyncThunk(
  'music/fetchMusicById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await musicService.getById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch music');
    }
  }
);

export const fetchArtistById = createAsyncThunk(
  'music/fetchArtistById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await musicService.getArtistById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch artist');
    }
  }
);

const musicSlice = createSlice({
  name: 'music',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<MusicFilters>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    setCurrentMusic: (state, action: PayloadAction<Music | null>) => {
      state.currentMusic = action.payload;
    },
    clearCurrentMusic: (state) => {
      state.currentMusic = null;
    },
    clearCurrentArtist: (state) => {
      state.currentArtist = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Music
      .addCase(fetchMusic.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMusic.fulfilled, (state, action) => {
        state.isLoading = false;
        state.music = action.payload.data;
        if (action.payload.pagination) {
          state.pagination = action.payload.pagination;
        }
      })
      .addCase(fetchMusic.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Trending
      .addCase(fetchTrending.fulfilled, (state, action) => {
        state.trending = action.payload;
      })
      // Fetch Latest
      .addCase(fetchLatest.fulfilled, (state, action) => {
        state.latest = action.payload;
      })
      // Fetch Genres
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
      })
      // Fetch Artists
      .addCase(fetchArtists.fulfilled, (state, action) => {
        state.artists = action.payload.data || action.payload;
      })
      // Fetch Music By ID
      .addCase(fetchMusicById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMusicById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentMusic = action.payload;
      })
      .addCase(fetchMusicById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Artist By ID
      .addCase(fetchArtistById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchArtistById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentArtist = action.payload;
      })
      .addCase(fetchArtistById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setFilters, clearFilters, setCurrentMusic, clearCurrentMusic, clearCurrentArtist } =
  musicSlice.actions;
export default musicSlice.reducer;
