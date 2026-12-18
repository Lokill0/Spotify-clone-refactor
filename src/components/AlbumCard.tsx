import { Link } from "react-router-dom";
import type { Album } from "../types/music";
import { bigArt } from "../utils/format";

export default function AlbumCard({ album }: { album: Album }) {
    return (
        <Link className="card" to={`/album/${album.id}`}>
            <div className="card-image-wrap">
                <img src={bigArt(album.cover)} alt={album.title} />
            </div>
            <p className="card-title">{album.title}</p>
            <p className="card-sub">{album.artist}</p>
        </Link>
    );
}