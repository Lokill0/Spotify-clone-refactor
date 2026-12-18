// Sostituisce la dimensione della copertina con una più grande
export function bigArt(url?: string): string {
    if (!url) return "";
    return url.replace(/100x100bb/i, "600x600bb");
}

// Converte i millisecondi in m:ss
export function formatTime(ms?: number): string {
    if (!ms || Number.isNaN(ms)) return "0:00";
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}