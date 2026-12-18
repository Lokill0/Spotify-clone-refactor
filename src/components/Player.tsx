import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addToHistory } from "../store/librarySlice";
import {
    nextTrack,
    prevTrack,
    setIsPlaying,
    setVolume,
    toggleRepeat,
    toggleShuffle,
} from "../store/playerSlice";
import { selectOwnerId } from "../store/selectors";
import { bigArt, formatTime } from "../utils/format";

export default function Player() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const prevVolumeRef = useRef(0.4);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const dispatch = useAppDispatch();
    const ownerId = useAppSelector(selectOwnerId);
    const { currentTrack, isPlaying, shuffleEnabled, repeatMode, volume } =
        useAppSelector((s) => s.player);

    // Volume
    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volume;
    }, [volume]);

    // Cambio brano: aggiorna la sorgente audio
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !currentTrack) return;
        audio.src = currentTrack.previewUrl ?? "";
    }, [currentTrack]);

    // Cronologia ascolti
    useEffect(() => {
        if (currentTrack) {
            dispatch(addToHistory({ ownerId, track: currentTrack }));
        }
    }, [currentTrack, ownerId, dispatch]);

    // Play e pausa
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !currentTrack) return;

        if (isPlaying) {
            audio.play().catch(() => dispatch(setIsPlaying(false)));
        } else {
            audio.pause();
        }
    }, [isPlaying, currentTrack, dispatch]);

    const handleEnded = () => {
        if (repeatMode === "one" && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => { });
            return;
        }
        dispatch(nextTrack());
    };

    // Calcola la posizione del click sulla barra (da 0 a 1)
    const getRatio = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    };

    const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
        const audio = audioRef.current;
        if (!audio || !duration) return;
        audio.currentTime = duration * getRatio(e);
    };

    const handleVolumeBar = (e: MouseEvent<HTMLDivElement>) => {
        dispatch(setVolume(getRatio(e)));
    };

    const toggleMute = () => {
        if (volume > 0) {
            prevVolumeRef.current = volume;
            dispatch(setVolume(0));
        } else {
            dispatch(setVolume(prevVolumeRef.current || 0.4));
        }
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <footer className="player">
            <audio
                ref={audioRef}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onEnded={handleEnded}
            />

            <div className="player-track">
                <div className="player-cover">
                    {currentTrack?.cover && (
                        <img src={bigArt(currentTrack.cover)} alt={currentTrack.title} />
                    )}
                </div>
                <div style={{ minWidth: 0 }}>
                    <p className="player-title">{currentTrack?.title ?? "Seleziona un brano"}</p>
                    <p className="player-artist">{currentTrack?.artist ?? "—"}</p>
                </div>
            </div>

            <div className="player-center">
                <div className="player-controls">
                    <button
                        className={`btn-ctrl ${shuffleEnabled ? "active" : ""}`}
                        onClick={() => dispatch(toggleShuffle())}
                        aria-label="Shuffle"
                    >
                        ⇄
                    </button>
                    <button
                        className="btn-ctrl"
                        onClick={() => dispatch(prevTrack())}
                        aria-label="Precedente"
                    >
                        ⏮
                    </button>
                    <button
                        className="btn-play"
                        onClick={() => {
                            if (!currentTrack) return;
                            dispatch(setIsPlaying(!isPlaying));
                        }}
                        aria-label="Play/Pausa"
                    >
                        {isPlaying ? "⏸" : "▶"}
                    </button>
                    <button
                        className="btn-ctrl"
                        onClick={() => dispatch(nextTrack())}
                        aria-label="Successivo"
                    >
                        ⏭
                    </button>
                    <button
                        className={`btn-ctrl ${repeatMode !== "off" ? "active" : ""}`}
                        onClick={() => dispatch(toggleRepeat())}
                        aria-label="Repeat"
                    >
                        {repeatMode === "one" ? "↻1" : "↻"}
                    </button>
                </div>

                <div className="player-progress">
                    <span>{formatTime(currentTime * 1000)}</span>
                    <div className="progress-bar" onClick={handleSeek}>
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span>{formatTime(duration * 1000)}</span>
                </div>
            </div>

            <div className="player-right">
                <button className="btn-ctrl" onClick={toggleMute} aria-label="Mute">
                    {volume === 0 ? "🔇" : "🔊"}
                </button>
                <div className="volume-bar" onClick={handleVolumeBar}>
                    <div className="volume-fill" style={{ width: `${volume * 100}%` }} />
                </div>
            </div>
        </footer>
    );
}