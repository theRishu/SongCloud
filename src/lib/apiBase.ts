// Where the UI sends /api/* requests.
// Empty = same site (when Next.js serves both UI and API, e.g. on the server).
// On GitHub Pages it is set at build time to the API server's URL.
export const API_BASE = (process.env.NEXT_PUBLIC_API_BASE ?? "").replace(/\/+$/, "");
