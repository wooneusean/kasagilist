import { Anime } from "@/interfaces/type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  favourites: Record<number, Anime>;
}

export const APP_STORAGE_KEY = "favourites";

const initialState: AppState = {
  favourites: {},
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setInitialData: (state, action: PayloadAction<Anime[]>) => {
      state.favourites = action.payload;
    },
    addToFavourites: (state, action: PayloadAction<Anime>) => {
      state.favourites[action.payload.mal_id] = action.payload;
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state.favourites));
    },
    removeFromFavourites: (state, action: PayloadAction<number>) => {
      delete state.favourites[action.payload];
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state.favourites));
    },
  },
});

export const { setInitialData, addToFavourites, removeFromFavourites } =
  appSlice.actions;

export const selectFavourites = (state: AppState) => state.favourites;

export default appSlice.reducer;
