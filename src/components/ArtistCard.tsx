import { Link } from "react-router-dom";
import type { Artist } from "../types/music";

export default function ArtistCard({ artist }: { artist: Artist }) {
    return (
        <Link className="card" to={`/artist/${artist.id}`}>
            <div
                className="card-image-wrap round"
                style={{ display: "grid", placeItems: "center", fontSize: 48, color: "#fff" }}
            >
                {artist.name.charAt(0).toUpperCase()}
            </div>
            <p className="card-title">{artist.name}</p>
            <p className="card-sub">Artista</p>
        </Link>
    );
}