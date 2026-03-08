# AudioBox — Interactive Prototype

A high-fidelity interactive prototype for the AudioBox personal music storage and streaming web app.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Stack
- React 18
- Vite 5
- Inline styles only (no CSS framework)

## Screens
- **Library** — Recently played, Albums, Playlists rows, full track list
- **Playlists** — Tile / list toggle, create, rename (double-click), delete
- **Playlist Detail** — Header with artwork, tracklist
- **Upload** — Drag & drop zone with simulated progress queue

## Interactions
- Double-click any track to play
- Right-click any track for context menu (Play Now, Play Next, Add to Queue, Add to Playlist, Rename, Delete)
- Persistent media player bar — seek, volume, shuffle, repeat
- Queue panel — add, reorder, remove tracks
- Heart / like toggle on all tracks
- Global search in top bar
- Storage meter in sidebar

## Notes
- This is a UI prototype — no real audio playback or backend
- All data is mocked in `src/App.jsx`
- Pricing: €2/month · 3 GB storage · Stripe (planned)
