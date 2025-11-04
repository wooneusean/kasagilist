import { Anime } from "@/interfaces/type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  favourites: Record<number, Anime>;
}

const initialState: AppState = {
  favourites: {},
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    addToFavourites: (state, action: PayloadAction<Anime>) => {
      state.favourites[action.payload.mal_id] = action.payload;
    },
    removeFromFavourites: (state, action: PayloadAction<number>) => {
      delete state.favourites[action.payload];
    },
  },
});

export const { addToFavourites, removeFromFavourites } = appSlice.actions;

export const selectFavourites = (state: AppState) => state.favourites;

export default appSlice.reducer;
