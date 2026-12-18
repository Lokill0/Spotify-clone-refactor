import type { Album, Artist, Track } from "../types/music";

const RAW_BASE = import.meta.env.VITE_API_BASE?.trim();
const BASE_URL =
    RAW_BASE && RAW_BASE.includes("itunes.apple.com")
        ? RAW_BASE.replace(/\/+$/, "")
        : "https://itunes.apple.com";

interface ItunesItem {
    wrapperType?: string;
    trackId?: number;
    collectionId?: number;
    artistId?: number;
    trackName?: string;
    collectionName?: string;
    artistName?: string;
    artworkUrl100?: string;
    previewUrl?: string;
    trackTimeMillis?: number;
}

interface ItunesResponse {
    results?: ItunesItem[];
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
    const res = await fetch(url, { signal });
    if (!res.ok) {
        throw new Error(`Errore API iTunes (${res.status})`);
    }
    return res.json() as Promise<T>;
}

function mapTrack(item: ItunesItem): Track {
    return {
        id: String(item.trackId),
        title: item.trackName?.trim() || "Brano sconosciuto",
        artist: item.artistName?.trim() || "Artista sconosciuto",
        artistId: item.artistId ? String(item.artistId) : undefined,
        album: item.collectionName,
        cover: item.artworkUrl100,
        previewUrl: item.previewUrl,
        durationMs: item.trackTimeMillis,
    };
}

function mapAlbum(item: ItunesItem): Album {
    return {
        id: String(item.collectionId),
        title: item.collectionName?.trim() || "Album sconosciuto",
        artist: item.artistName?.trim() || "Artista sconosciuto",
        artistId: item.artistId ? String(item.artistId) : undefined,
        cover: item.artworkUrl100,
    };
}

export async function searchTracks(
    term: string,
    limit = 25,
    signal?: AbortSignal
): Promise<Track[]> {
    const data = await fetchJson<ItunesResponse>(
        `${BASE_URL}/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=${limit}`,
        signal
    );
    return (data.results ?? []).filter((r) => Boolean(r.trackId)).map(mapTrack);
}

export async function searchAlbums(
    term: string,
    limit = 20,
    signal?: AbortSignal
): Promise<Album[]> {
    const data = await fetchJson<ItunesResponse>(
        `${BASE_URL}/search?term=${encodeURIComponent(term)}&media=music&entity=album&limit=${limit}`,
        signal
    );
    return (data.results ?? []).filter((r) => Boolean(r.collectionId)).map(mapAlbum);
}

export async function searchArtists(
    term: string,
    limit = 12,
    signal?: AbortSignal
): Promise<Artist[]> {
    const data = await fetchJson<ItunesResponse>(
        `${BASE_URL}/search?term=${encodeURIComponent(term)}&media=music&entity=musicArtist&limit=${limit}`,
        signal
    );
    return (data.results ?? [])
        .filter((r) => Boolean(r.artistId && r.artistName))
        .map((r) => ({ id: String(r.artistId), name: (r.artistName as string).trim() }));
}

export async function getAlbumDetails(
    albumId: string,
    signal?: AbortSignal
): Promise<{ album: Album | null; tracks: Track[] }> {
    const data = await fetchJson<ItunesResponse>(
        `${BASE_URL}/lookup?id=${encodeURIComponent(albumId)}&entity=song`,
        signal
    );
    const results = data.results ?? [];
    const albumItem = results.find((r) => r.wrapperType === "collection");
    const trackItems = results.filter((r) => r.wrapperType === "track" && Boolean(r.trackId));

    return {
        album: albumItem ? mapAlbum(albumItem) : null,
        tracks: trackItems.map(mapTrack),
    };
}

export async function getArtistDetails(
    artistId: string,
    signal?: AbortSignal
): Promise<{
    artist: (Artist & { cover?: string }) | null;
    tracks: Track[];
    albums: Album[];
}> {
    const id = encodeURIComponent(artistId);
    const [songsRes, albumsRes] = await Promise.allSettled([
        fetchJson<ItunesResponse>(`${BASE_URL}/lookup?id=${id}&entity=song&limit=10`, signal),
        fetchJson<ItunesResponse>(`${BASE_URL}/lookup?id=${id}&entity=album&limit=20`, signal),
    ]);

    if (songsRes.status === "rejected" && albumsRes.status === "rejected") {
        throw songsRes.reason;
    }

    const songsData = songsRes.status === "fulfilled" ? songsRes.value : { results: [] };
    const albumsData = albumsRes.status === "fulfilled" ? albumsRes.value : { results: [] };

    const tracks = (songsData.results ?? [])
        .filter((r) => r.wrapperType === "track" && Boolean(r.trackId))
        .map(mapTrack);
    const albums = (albumsData.results ?? [])
        .filter((r) => r.wrapperType === "collection" && Boolean(r.collectionId))
        .map(mapAlbum);

    const name =
        (albumsData.results ?? []).find((r) => r.wrapperType === "artist")?.artistName ??
        tracks[0]?.artist ??
        albums[0]?.artist;

    return {
        artist: name ? { id: artistId, name: name.trim(), cover: albums[0]?.cover } : null,
        tracks,
        albums,
    };
}