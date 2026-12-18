import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AlbumCard from "../components/AlbumCard";
import TrackRow from "../components/TrackRow";
import {
    getArtistDetails,
    searchAlbums,
    searchArtists,
    searchTracks,
} from "../services/itunesApi";
import { useAppDispatch } from "../store/hooks";
import { setQueueAndPlay } from "../store/playerSlice";
import type { Album, Artist, Track } from "../types/music";
import { bigArt } from "../utils/format";

function ArtistContent({ param }: { param: string }) {
    const dispatch = useAppDispatch();

    const [artist, setArtist] = useState<(Artist & { cover?: string }) | null>(null);
    const [tracks, setTracks] = useState<Track[]>([]);
    const [albums, setAlbums] = useState<Album[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        const decoded = decodeURIComponent(param).trim();
        const isNumericId = /^\d+$/.test(decoded);

        const load = async () => {
            if (isNumericId) {
                const res = await getArtistDetails(decoded);
                if (res.artist || res.tracks.length > 0 || res.albums.length > 0) {
                    return res;
                }
            }

            const [artistsRes, tracksRes, albumsRes] = await Promise.all([
                searchArtists(decoded, 5),
                searchTracks(decoded, 15),
                searchAlbums(decoded, 15),
            ]);

            const matched = artistsRes[0];
            if (!matched && tracksRes.length === 0 && albumsRes.length === 0) {
                return { artist: null, tracks: [], albums: [] };
            }

            return {
                artist: {
                    id: matched?.id ?? decoded,
                    name: matched?.name ?? decoded,
                    cover: albumsRes[0]?.cover ?? tracksRes[0]?.cover,
                },
                tracks: tracksRes,
                albums: albumsRes,
            };
        };

        load()
            .then((res) => {
                if (!active) return;
                setArtist(res.artist);
                setTracks(res.tracks);
                setAlbums(res.albums);
            })
            .catch(() => {
                if (active) setError("Impossibile caricare i dati dell’artista.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [param]);

    if (loading) return <p>Caricamento artista...</p>;
    if (error) return <p className="error-text">{error}</p>;
    if (!artist) return <p>Artista non trovato.</p>;

    return (
        <>
            <div className="hero">
                {artist.cover && (
                    <div className="hero-cover round">
                        <img src={bigArt(artist.cover)} alt={artist.name} />
                    </div>
                )}
                <div>
                    <p className="hero-kicker">Artista</p>
                    <h1 className="hero-title">{artist.name}</h1>
                </div>
            </div>

            {tracks.length > 0 && (
                <>
                    <button
                        type="button"
                        className="btn-play-big"
                        onClick={() => dispatch(setQueueAndPlay({ tracks, startIndex: 0 }))}
                        aria-label="Riproduci brani popolari"
                    >
                        ▶
                    </button>

                    <section className="section-row">
                        <h2>Brani popolari</h2>
                        {tracks.map((track, idx) => (
                            <TrackRow key={track.id} track={track} queue={tracks} index={idx} />
                        ))}
                    </section>
                </>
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
        </>
    );
}

export default function ArtistPage() {
    const params = useParams<{ id?: string; name?: string }>();
    const param = params.id ?? params.name;
    if (!param) return <p>Artista non trovato.</p>;
    return <ArtistContent key={param} param={param} />;
}