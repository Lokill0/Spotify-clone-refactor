import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SortOption, ThemeMode } from "../types/music";

interface UiState {
    theme: ThemeMode;
    lastSearch: string;
    sortBy: SortOption;
}

const initialState: UiState = {
    theme: "dark",
    lastSearch: "",
    sortBy: "relevance",
};

const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        toggleTheme(state) {
            state.theme = state.theme === "dark" ? "light" : "dark";
        },
        setLastSearch(state, action: PayloadAction<string>) {
            state.lastSearch = action.payload;
        },
        setSortBy(state, action: PayloadAction<SortOption>) {
            state.sortBy = action.payload;
        },
    },
});

export const { toggleTheme, setLastSearch, setSortBy } = uiSlice.actions;
export default uiSlice.reducer;