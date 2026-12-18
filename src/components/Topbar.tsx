import { useNavigate } from "react-router-dom";
import MobileNavDropdown from "./MobileNavDropdown";

interface Props {
    children?: React.ReactNode;
}

export default function Topbar({ children }: Props) {
    const navigate = useNavigate();

    return (
        <header className="topbar">
            <div className="topbar-nav">
                <MobileNavDropdown />
                <button
                    type="button"
                    className="nav-btn"
                    onClick={() => navigate(-1)}
                    aria-label="Indietro"
                >
                    ‹
                </button>
                <button
                    type="button"
                    className="nav-btn"
                    onClick={() => navigate(1)}
                    aria-label="Avanti"
                >
                    ›
                </button>
            </div>

            {children && <div className="topbar-actions">{children}</div>}
        </header>
    );
}