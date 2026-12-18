import { useEffect, useState, type FormEvent } from "react";
import AlbumCard from "../components/AlbumCard";
import ArtistCard from "../components/ArtistCard";
import TrackCard from "../components/TrackCard";
import { searchAlbums, searchArtists, searchTracks } from "../services/itunesApi";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setLastSearch } from "../store/uiSlice";
import type { Album, Artist, Track } from "../types/music";

const MIN_DEBOUNCE_CHARS = 3;

export default function Search() {
    const dispatch = useAppDispatch();
    const lastSearch = useAppSelector((s) => s.ui.lastSearch);

    const [query, setQuery] = useState(lastSearch);
    const [tracks, setTracks] = useState<Track[]>([]);
    const [albums, setAlbums] = useState<Album[]>([]);
    const [artists, setArtists] = useState<Artist[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const runSearch = async (rawTerm: string) => {
        const term = rawTerm.trim();
        if (!term) {
            setTracks([]);
            setAlbums([]);
            setArtists([]);
            setSearched(false);
            setError(null);
            return;
        }

        dispatch(setLastSearch(term));
        setLoading(true);
        setError(null);
        try {
            const [tracksRes, albumsRes, artistsRes] = await Promise.all([
                searchTracks(term),
                searchAlbums(term),
                searchArtists(term),
            ]);
            setTracks(tracksRes);
            setAlbums(albumsRes);
            setArtists(artistsRes);
            setSearched(true);
        } catch {
            setError("Errore durante la ricerca. Riprova.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const trimmed = query.trim();
        if (trimmed.length < MIN_DEBOUNCE_CHARS) {
            if (!trimmed) {
                setTracks([]);
                setAlbums([]);
                setArtists([]);
                setSearched(false);
                setError(null);
            }
            return;
        }

        const timer = window.setTimeout(() => {
            void runSearch(trimmed);
        }, 350);

        return () => window.clearTimeout(timer);
    }, [query]);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        void runSearch(query);
    };

    const noResults =
        searched && !loading && tracks.length === 0 && albums.length === 0 && artists.length === 0;

    return (
        <div className="search-page">
            <form className="search-controls search-controls--centered" onSubmit={handleSubmit}>
                <input
                    className="search-input"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cerca brani, album o artisti..."
                />
                <button className="pill-btn" type="submit" disabled={loading}>
                    {loading ? "Ricerca..." : "Cerca"}
                </button>
            </form>

            {error && <p className="error-text">{error}</p>}
            {noResults && <p>Nessun risultato trovato.</p>}

            {tracks.length > 0 && (
                <section className="section-row">
                    <h2>Brani</h2>
                    <div className="grid">
                        {tracks.map((track, idx) => (
                            <TrackCard key={track.id} track={track} queue={tracks} index={idx} />
                        ))}
                    </div>
                </section>
            )}

            {albums.length > 0 && (
                <section className="section-row">
                    <h2>Album</h2>
                    <div className="grid">
                        {albums.map((album) => (
                            <AlbumCard key={album.id} album={album} />
                        ))}
                    </div>
                </section>
            )}

            {artists.length > 0 && (
                <section className="section-row">
                    <h2>Artisti</h2>
                    <div className="grid">
                        {artists.map((artist) => (
                            <ArtistCard key={artist.id} artist={artist} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}