import { useEffect, useState } from "react";
import TrackCard from "../components/TrackCard";
import { searchTracks } from "../services/itunesApi";
import { useAppSelector } from "../store/hooks";
import { selectFavourites, selectHistory } from "../store/selectors";
import type { Track } from "../types/music";

// Sezione con titolo e griglia di brani
function TrackSection({ title, tracks }: { title: string; tracks: Track[] }) {
    if (tracks.length === 0) return null;
    return (
        <section className="section-row">
            <h2>{title}</h2>
            <div className="grid">
                {tracks.map((track, idx) => (
                    <TrackCard key={track.id} track={track} queue={tracks} index={idx} />
                ))}
            </div>
        </section>
    );
}

export default function Home() {
    const [pop, setPop] = useState<Track[]>([]);
    const [rock, setRock] = useState<Track[]>([]);
    const [hits, setHits] = useState<Track[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const history = useAppSelector(selectHistory);
    const favourites = useAppSelector(selectFavourites);

    useEffect(() => {
        let active = true;

        Promise.all([
            searchTracks("pop", 12),
            searchTracks("rock", 12),
            searchTracks("hits pop", 12),
        ])
            .then(([popRes, rockRes, hitsRes]) => {
                if (!active) return;
                setPop(popRes);
                setRock(rockRes);
                setHits(hitsRes);
            })
            .catch(() => {
                if (active) setError("Impossibile caricare i brani.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    if (loading) return <p>Caricamento brani...</p>;
    if (error) return <p className="error-text">{error}</p>;

    return (
        <>
            <TrackSection title="Ascoltati di recente" tracks={history} />
            <TrackSection title="I tuoi preferiti" tracks={favourites} />
            <TrackSection title="Suggerimenti pop" tracks={pop} />
            <TrackSection title="Suggerimenti rock" tracks={rock} />
            <TrackSection title="Suggerimenti hits" tracks={hits} />
        </>
    );
}