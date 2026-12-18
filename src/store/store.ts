import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import libraryReducer from "./librarySlice";
import playerReducer from "./playerSlice";
import uiReducer from "./uiSlice";

const STORAGE_KEY = "spotify_clone_state_v2";

const rootReducer = combineReducers({
  auth: authReducer,
  library: libraryReducer,
  player: playerReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const loadState = (): Partial<RootState> | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as Partial<RootState>;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
});

// Salva su localStorage auth, library e ui ad ogni cambio di stato
store.subscribe(() => {
  try {
    const state = store.getState();
    const toSave = {
      auth: state.auth,
      library: state.library,
      ui: state.ui,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignora errori di quota localStorage
  }
});

export type AppDispatch = typeof store.dispatch;