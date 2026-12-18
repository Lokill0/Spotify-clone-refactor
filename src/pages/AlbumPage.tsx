import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TrackRow from "../components/TrackRow";
import { getAlbumDetails } from "../services/itunesApi";
import { useAppDispatch } from "../store/hooks";
import { setQueueAndPlay } from "../store/playerSlice";
import type { Album, Track } from "../types/music";
import { bigArt } from "../utils/format";

function AlbumContent({ id }: { id: string }) {
    const dispatch = useAppDispatch();

    const [album, setAlbum] = useState<Album | null>(null);
    const [tracks, setTracks] = useState<Track[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        getAlbumDetails(id)
            .then((res) => {
                if (!active) return;
                setAlbum(res.album);
                setTracks(res.tracks);
            })
            .catch(() => {
                if (active) setError("Impossibile caricare i dettagli dell’album.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) return <p>Caricamento album...</p>;
    if (error) return <p className="error-text">{error}</p>;
    if (!album) return <p>Album non trovato.</p>;

    return (
        <>
            <div className="hero">
                {album.cover && (
                    <div className="hero-cover">
                        <img src={bigArt(album.cover)} alt={album.title} />
                    </div>
                )}
                <div>
                    <p className="hero-kicker">Album</p>
                    <h1 className="hero-title">{album.title}</h1>
                    <p className="hero-sub">
                        {album.artistId ? (
                            <Link to={`/artist/${album.artistId}`}>{album.artist}</Link>
                        ) : (
                            album.artist
                        )}
                    </p>
                </div>
            </div>

            <button
                type="button"
                className="btn-play-big"
                onClick={() => dispatch(setQueueAndPlay({ tracks, startIndex: 0 }))}
                aria-label="Riproduci album"
            >
                ▶
            </button>

            <div>
                {tracks.map((track, idx) => (
                    <TrackRow
                        key={track.id}
                        track={track}
                        queue={tracks}
                        index={idx}
                        showArtist={false}
                    />
                ))}
            </div>
        </>
    );
}

// La key fa ripartire il caricamento quando cambia l'id nell'URL
export default function AlbumPage() {
    const { id } = useParams<{ id: string }>();
    if (!id) return <p>Album non trovato.</p>;
    return <AlbumContent key={id} id={id} />;
}