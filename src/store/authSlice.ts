import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/music";

interface AuthState {
    currentUser: User | null;
}

const initialState: AuthState = {
    currentUser: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login(state, action: PayloadAction<{ username: string }>) {
            const username = action.payload.username.trim();
            if (!username) return;
            state.currentUser = { id: username.toLowerCase(), username };
        },
        logout(state) {
            state.currentUser = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;