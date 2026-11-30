import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
    name: "favorites",
    initialState: [],
    reducers: {
        toogleFavorites(state, action) {
            state.name = action.payload
        },
        removedFavorites(state) { },
        clearFavorites(state) { },
    },
});

export const { toogleFavorites, removedFavorites, clearFavorites } =
    favoriteSlice.actions;

export default favoriteSlice.reducer; // connect with store