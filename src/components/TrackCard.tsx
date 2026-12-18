import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavourite } from "../store/librarySlice";
import { setQueueAndPlay } from "../store/playerSlice";
import { selectFavourites, selectOwnerId } from "../store/selectors";
import type { Track } from "../types/music";
import { bigArt } from "../utils/format";

interface Props {
    track: Track;
    queue: Track[];
    index: number;
}

export default function TrackCard({ track, queue, index }: Props) {
    const dispatch = useAppDispatch();
    const ownerId = useAppSelector(selectOwnerId);
    const isFav = useAppSelector((s) => selectFavourites(s).some((t) => t.id === track.id));

    const handlePlay = () => {
        dispatch(setQueueAndPlay({ tracks: queue, startIndex: index }));
    };

    const handleFav = (e: MouseEvent) => {
        e.stopPropagation();
        dispatch(toggleFavourite({ ownerId, track }));
    };

    return (
        <div className="card" onClick={handlePlay}>
            <div className="card-image-wrap">
                <img src={bigArt(track.cover)} alt={track.title} />
            </div>
            <button
                type="button"
                className="card-play"
                onClick={(e) => {
                    e.stopPropagation();
                    handlePlay();
                }}
                aria-label="Riproduci"
            >
                ▶
            </button>
            <button
                type="button"
                className={`card-fav ${isFav ? "is-fav" : ""}`}
                onClick={handleFav}
                aria-label="Preferito"
            >
                {isFav ? "♥" : "♡"}
            </button>
            <p className="card-title">{track.title}</p>
            {track.artistId ? (
                <Link
                    className="card-sub"
                    to={`/artist/${track.artistId}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {track.artist}
                </Link>
            ) : (
                <span className="card-sub">{track.artist}</span>
            )}
        </div>
    );
}