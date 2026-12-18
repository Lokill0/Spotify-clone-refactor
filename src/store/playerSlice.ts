import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RepeatMode, Track } from "../types/music";

interface PlayerState {
    queue: Track[];
    currentIndex: number;
    currentTrack: Track | null;
    isPlaying: boolean;
    volume: number;
    shuffleEnabled: boolean;
    repeatMode: RepeatMode;
}

const initialState: PlayerState = {
    queue: [],
    currentIndex: -1,
    currentTrack: null,
    isPlaying: false,
    volume: 0.4,
    shuffleEnabled: false,
    repeatMode: "off",
};

const repeatOrder: RepeatMode[] = ["off", "all", "one"];

const goToIndex = (state: PlayerState, index: number) => {
    if (state.queue.length === 0 || index < 0 || index >= state.queue.length) {
        state.currentIndex = -1;
        state.currentTrack = null;
        return;
    }
    state.currentIndex = index;
    state.currentTrack = state.queue[index];
};

const pickRandomIndex = (length: number, excludeIndex: number): number => {
    if (length <= 1) return 0;
    let candidate = excludeIndex;
    for (let i = 0; i < 8 && candidate === excludeIndex; i += 1) {
        candidate = Math.floor(Math.random() * length);
    }
    if (candidate === excludeIndex) {
        candidate = (excludeIndex + 1) % length;
    }
    return candidate;
};

const playerSlice = createSlice({
    name: "player",
    initialState,
    reducers: {
        setQueueAndPlay(state, action: PayloadAction<{ tracks: Track[]; startIndex: number }>) {
            const { tracks, startIndex } = action.payload;
            state.queue = tracks;
            if (tracks.length === 0) {
                goToIndex(state, -1);
                state.isPlaying = false;
                return;
            }
            const clampedIndex = Math.min(Math.max(0, startIndex), tracks.length - 1);
            goToIndex(state, clampedIndex);
            state.isPlaying = state.currentTrack !== null;
        },
        setIsPlaying(state, action: PayloadAction<boolean>) {
            state.isPlaying = action.payload && state.currentTrack !== null;
        },
        setVolume(state, action: PayloadAction<number>) {
            if (!Number.isFinite(action.payload)) return;
            state.volume = Math.min(1, Math.max(0, action.payload));
        },
        toggleShuffle(state) {
            state.shuffleEnabled = !state.shuffleEnabled;
        },
        toggleRepeat(state) {
            const next = (repeatOrder.indexOf(state.repeatMode) + 1) % repeatOrder.length;
            state.repeatMode = repeatOrder[next];
        },
        nextTrack(state) {
            const length = state.queue.length;
            if (length === 0) return;

            if (state.repeatMode === "one" && state.currentIndex >= 0) {
                goToIndex(state, state.currentIndex);
                state.isPlaying = true;
                return;
            }

            let next = state.shuffleEnabled
                ? pickRandomIndex(length, state.currentIndex)
                : state.currentIndex + 1;

            if (next >= length) {
                if (state.repeatMode === "all") {
                    next = 0;
                } else {
                    state.isPlaying = false;
                    return;
                }
            }
            goToIndex(state, next);
            state.isPlaying = state.currentTrack !== null;
        },
        prevTrack(state) {
            const length = state.queue.length;
            if (length === 0) return;

            if (state.shuffleEnabled && length > 1) {
                goToIndex(state, pickRandomIndex(length, state.currentIndex));
                state.isPlaying = state.currentTrack !== null;
                return;
            }

            const prev = state.currentIndex - 1;
            if (prev < 0) {
                goToIndex(state, state.repeatMode === "all" ? length - 1 : 0);
            } else {
                goToIndex(state, prev);
            }
            state.isPlaying = state.currentTrack !== null;
        },
    },
});

export const {
    setQueueAndPlay,
    setIsPlaying,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    nextTrack,
    prevTrack,
} = playerSlice.actions;
export default playerSlice.reducer;