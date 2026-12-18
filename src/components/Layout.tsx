import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import Player from "./Player";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
    const theme = useAppSelector((s) => s.ui.theme);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    return (
        <div className="app">
            <Sidebar />
            <main className="main">
                <Topbar />
                <div className="page">
                    <Outlet />
                </div>
            </main>
            <Player />
        </div>
    );
}