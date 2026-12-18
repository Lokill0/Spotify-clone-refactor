export interface Artist {
    id: string;
    name: string;
}

export interface Album {
    id: string;
    title: string;
    artist: string;
    artistId?: string;
    cover?: string;
}

export interface Track {
    id: string;
    title: string;
    artist: string;
    artistId?: string;
    album?: string;
    cover?: string;
    previewUrl?: string;
    durationMs?: number;
}

export interface UserLibrary {
    favourites: Track[];
    history: Track[];
}

export interface User {
    id: string;
    username: string;
}

export type ThemeMode = "dark" | "light";
export type SortOption = "relevance" | "title" | "artist";
export type RepeatMode = "off" | "all" | "one";