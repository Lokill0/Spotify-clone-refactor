import { Link, NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setQueueAndPlay } from "../store/playerSlice";
import { selectFavourites, selectHistory } from "../store/selectors";

export default function Sidebar() {
    const dispatch = useAppDispatch();
    const favourites = useAppSelector(selectFavourites);
    const history = useAppSelector(selectHistory);

    // Mostra solo gli ultimi 8 brani ascoltati
    const recent = history.slice(0, 8);
    const recentFavourites = favourites.slice(0, 8);

    return (
        <aside className="sidebar">
            <Link to="/" className="brand" aria-label="Spotify Home">
                <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    aria-hidden="true"
                    style={{ color: "var(--success)" }}
                >
                    <path
                        fill="currentColor"
                        d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5zm4.82 15.14a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 0 1-.33-1.46c4.58-1.05 8.5-.6 11.66 1.34.35.21.46.68.25 1.03zm1.29-2.87a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.98-1.4a.94.94 0 1 1-.55-1.8c4.37-1.33 9.79-.68 13.51 1.6.44.27.58.85.31 1.29zm.11-2.99c-3.87-2.3-10.26-2.51-13.97-1.38a1.12 1.12 0 1 1-.65-2.15c4.26-1.29 11.32-1.04 15.79 1.61a1.12 1.12 0 0 1-1.17 1.92z"
                    />
                </svg>
                <span>Spotify</span>
            </Link>

            <nav className="sidebar-nav" aria-label="Navigazione principale">
                <NavLink to="/" end>
                    🏠 Home
                </NavLink>
                <NavLink to="/search">🔍 Cerca</NavLink>
            </nav>

            <div>
                <p className="sidebar-section-title">
                    💚 I miei preferiti ({favourites.length})
                </p>
                {recentFavourites.length === 0 ? (
                    <p
                        style={{
                            color: "var(--text-secondary)",
                            fontSize: 13,
                            padding: "4px 12px",
                            margin: 0,
                        }}
                    >
                        Nessun preferito
                    </p>
                ) : (
                    <ul className="sidebar-list">
                        {recentFavourites.map((track, idx) => (
                            <li key={track.id}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        dispatch(
                                            setQueueAndPlay({
                                                tracks: favourites,
                                                startIndex: idx,
                                            })
                                        )
                                    }
                                    title={`${track.title} - ${track.artist}`}
                                >
                                    {track.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div>
                <p className="sidebar-section-title">Ascoltati di recente</p>
                {recent.length === 0 ? (
                    <p
                        style={{
                            color: "var(--text-secondary)",
                            fontSize: 13,
                            padding: "4px 12px",
                            margin: 0,
                        }}
                    >
                        Nessun brano recente
                    </p>
                ) : (
                    <ul className="sidebar-list">
                        {recent.map((track, idx) => (
                            <li key={track.id}>
                                <button
                                    type="button"
                                    onClick={() =>
                                        dispatch(setQueueAndPlay({ tracks: recent, startIndex: idx }))
                                    }
                                    title={`${track.title} - ${track.artist}`}
                                >
                                    {track.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </aside>
    );
}