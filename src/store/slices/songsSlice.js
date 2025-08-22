import { createSlice } from '@reduxjs/toolkit';

const mockSongs = [
  {
    id: 2,
    title: "Faded",
    singer: "Alan Walker",
    year: 2015,
    genre: "Electronic",
    duration: "3:32",
    album: "Different World",
    filename: "Alan Walker - Faded(MP3_160K).mp3"
  },
  {
    id: 3,
    title: "That's What I Like",
    singer: "Bruno Mars",
    year: 2016,
    genre: "R&B",
    duration: "3:26",
    album: "24K Magic",
    filename: "Bruno Mars - That_s What I Like [Official Music Video](MP3_160K).mp3"
  },
  {
    id: 4,
    title: "Summer",
    singer: "Calvin Harris",
    year: 2014,
    genre: "Electronic",
    duration: "3:42",
    album: "Motion",
    filename: "Calvin Harris - Summer (Official Video)(MP3_160K).mp3"
  },
  {
    id: 5,
    title: "This Is What You Came For",
    singer: "Calvin Harris_ Rihanna",
    year: 2016,
    genre: "Electronic",
    duration: "3:42",
    album: "This Is What You Came For",
    filename: "Calvin Harris_ Rihanna - This Is What You Came For (Official Video)(MP3_160K).mp3"
  }
];

const initialState = {
  songs: mockSongs,
  filteredSongs: mockSongs,
  currentlyPlaying: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  filters: {
    search: '',
    genre: '',
    year: '',
    singer: '',
    yearRange: [1900, 2024],
    sortBy: 'title'
  },
  loading: false,
  error: null
};

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    setSongs: (state, action) => {
      state.songs = action.payload;
      state.filteredSongs = action.payload;
    },

    updateSong: (state, action) => {
      const { id, ...updates } = action.payload;
      const songIndex = state.songs.findIndex(song => song.id === id);
      if (songIndex !== -1) {
        state.songs[songIndex] = { ...state.songs[songIndex], ...updates };
        state.filteredSongs = state.songs;
      }
    },
    deleteSong: (state, action) => {
      const songId = action.payload;
      state.songs = state.songs.filter(song => song.id !== songId);
      state.filteredSongs = state.songs;
      
      if (state.currentlyPlaying && state.currentlyPlaying.id === songId) {
        state.currentlyPlaying = null;
        state.isPlaying = false;
        state.currentTime = 0;
        state.duration = 0;
      }
    },
    setCurrentlyPlaying: (state, action) => {
      state.currentlyPlaying = action.payload;
      if (action.payload) {
        state.isPlaying = true;
      } else {
        state.isPlaying = false;
        state.currentTime = 0;
        state.duration = 0;
      }
    },
    setPlaybackState: (state, action) => {
      const { isPlaying, currentTime, duration } = action.payload;
      if (isPlaying !== undefined) state.isPlaying = isPlaying;
      if (currentTime !== undefined) state.currentTime = currentTime;
      if (duration !== undefined) state.duration = duration;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    applyFilters: (state) => {
      let filtered = state.songs;
      
      if (state.filters.search) {
        const searchTerm = state.filters.search.toLowerCase();
        filtered = filtered.filter(song => 
          song.title.toLowerCase().includes(searchTerm) ||
          song.singer.toLowerCase().includes(searchTerm) ||
          song.album.toLowerCase().includes(searchTerm)
        );
      }
      
      if (state.filters.genre) {
        filtered = filtered.filter(song => song.genre === state.filters.genre);
      }
      
      if (state.filters.singer) {
        filtered = filtered.filter(song => song.singer === state.filters.singer);
      }
      
      if (state.filters.yearRange && state.filters.yearRange.length === 2) {
        const [minYear, maxYear] = state.filters.yearRange;
        filtered = filtered.filter(song => song.year >= minYear && song.year <= maxYear);
      }
      
      if (state.filters.sortBy) {
        filtered = [...filtered].sort((a, b) => {
          switch (state.filters.sortBy) {
            case 'title':
              return a.title.localeCompare(b.title);
            case 'singer':
              return a.singer.localeCompare(b.singer);
            case 'year':
              return a.year - b.year;
            default:
              return 0;
          }
        });
      }
      
      state.filteredSongs = filtered;
    },
    clearAllSongs: (state) => {
      state.songs = [];
      state.filteredSongs = [];
      state.currentlyPlaying = null;
      state.isPlaying = false;
      state.currentTime = 0;
      state.duration = 0;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {
  setSongs,
  updateSong,
  deleteSong,
  setCurrentlyPlaying,
  setPlaybackState,
  setVolume,
  setFilters,
  applyFilters,
  clearAllSongs,
  setLoading,
  setError
} = songsSlice.actions;

export default songsSlice.reducer;
