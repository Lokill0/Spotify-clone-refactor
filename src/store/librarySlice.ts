import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Track, UserLibrary } from "../types/music";

const MAX_HISTORY = 12;

interface LibraryState {
    byOwner: Record<string, UserLibrary>;
}

const initialState: LibraryState = {
    byOwner: {
        guest: { favourites: [], history: [] },
    },
};

const normalizeOwnerId = (ownerId: string) => ownerId.trim().toLowerCase() || "guest";

const ensureOwner = (state: LibraryState, ownerId: string): UserLibrary => {
    const key = normalizeOwnerId(ownerId);
    if (!state.byOwner[key]) {
        state.byOwner[key] = { favourites: [], history: [] };
    }
    return state.byOwner[key];
};

const librarySlice = createSlice({
    name: "library",
    initialState,
    reducers: {
        toggleFavourite(state, action: PayloadAction<{ ownerId: string; track: Track }>) {
            const lib = ensureOwner(state, action.payload.ownerId);
            const exists = lib.favourites.some((t) => t.id === action.payload.track.id);
            lib.favourites = exists
                ? lib.favourites.filter((t) => t.id !== action.payload.track.id)
                : [action.payload.track, ...lib.favourites];
        },
        addToHistory(state, action: PayloadAction<{ ownerId: string; track: Track }>) {
            const lib = ensureOwner(state, action.payload.ownerId);
            const filtered = lib.history.filter((t) => t.id !== action.payload.track.id);
            lib.history = [action.payload.track, ...filtered].slice(0, MAX_HISTORY);
        },
    },
});

export const { toggleFavourite, addToHistory } = librarySlice.actions;
export default librarySlice.reducer;