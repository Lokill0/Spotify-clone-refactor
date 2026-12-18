import type { MouseEvent } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavourite } from "../store/librarySlice";
import { setQueueAndPlay } from "../store/playerSlice";
import { selectFavourites, selectOwnerId } from "../store/selectors";
import type { Track } from "../types/music";
import { formatTime } from "../utils/format";

interface Props {
    track: Track;
    queue: Track[];
    index: number;
    showArtist?: boolean;
}

export default function TrackRow({ track, queue, index, showArtist = true }: Props) {
    const dispatch = useAppDispatch();
    const ownerId = useAppSelector(selectOwnerId);
    const isFav = useAppSelector((s) => selectFavourites(s).some((t) => t.id === track.id));
    const playing = useAppSelector(
        (s) => s.player.isPlaying && s.player.currentTrack?.id === track.id
    );

    const handlePlay = () => {
        dispatch(setQueueAndPlay({ tracks: queue, startIndex: index }));
    };

    const handleFav = (e: MouseEvent) => {
        e.stopPropagation();
        dispatch(toggleFavourite({ ownerId, track }));
    };

    return (
        <div
            className={`track-row ${playing ? "is-playing" : ""}`}
            onClick={handlePlay}
        >
            <div className="track-row-index-wrap">
                <span className="track-row-index">{index + 1}</span>
                <button
                    type="button"
                    className="track-row-play"
                    onClick={(e) => {
                        e.stopPropagation();
                        handlePlay();
                    }}
                    aria-label={playing ? `In riproduzione: ${track.title}` : `Riproduci ${track.title}`}
                >
                    {playing ? "❚❚" : "▶"}
                </button>
            </div>

            <div style={{ minWidth: 0 }}>
                <div className="card-title" style={{ margin: 0 }}>
                    {track.title}
                </div>
                {showArtist && <div className="card-sub">{track.artist}</div>}
            </div>

            <span className="track-row-duration">{formatTime(track.durationMs)}</span>

            <button
                type="button"
                className={`track-fav ${isFav ? "is-fav" : ""}`}
                onClick={handleFav}
                aria-label="Preferito"
            >
                {isFav ? "♥" : "♡"}
            </button>
        </div>
    );
}