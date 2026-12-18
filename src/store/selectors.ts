import type { Track } from "../types/music";
import type { RootState } from "./store";

// Array vuoto condiviso: evita di creare un nuovo array a ogni lettura
const EMPTY_TRACKS: Track[] = [];

export const selectOwnerId = (s: RootState) => s.auth.currentUser?.id ?? "guest";

export const selectFavourites = (s: RootState) =>
    s.library.byOwner[selectOwnerId(s)]?.favourites ?? EMPTY_TRACKS;

export const selectHistory = (s: RootState) =>
    s.library.byOwner[selectOwnerId(s)]?.history ?? EMPTY_TRACKS;