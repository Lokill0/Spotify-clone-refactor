import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div style={{ padding: "40px 0", textAlign: "center" }}>
            <h1>404</h1>
            <p>Pagina non trovata.</p>
            <Link className="pill-btn" to="/">
                Torna alla Home
            </Link>
        </div>
    );
}