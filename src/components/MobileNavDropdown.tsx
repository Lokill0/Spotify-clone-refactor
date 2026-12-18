import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

export default function MobileNavDropdown() {
    const [open, setOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!wrapRef.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    return (
        <div className="mobile-menu-wrap" ref={wrapRef}>
            <button
                type="button"
                className="nav-btn mobile-menu-btn"
                aria-label="Apri menu di navigazione"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                ☰
            </button>

            {open && (
                <nav className="mobile-dropdown" aria-label="Menu mobile">
                    <NavLink to="/" end onClick={() => setOpen(false)}>
                        🏠 Home
                    </NavLink>
                    <NavLink to="/search" onClick={() => setOpen(false)}>
                        🔍 Cerca
                    </NavLink>
                </nav>
            )}
        </div>
    );
}