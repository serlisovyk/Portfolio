# Pet projects: gallery and full-screen view (MY-1057)

**Goal:** each project shows one screen recording and four pictures; the pictures open on the
full screen.

## Choices

- **Recordings are MP4 (H.264)**, encoded once from the animated WebP of the mockup. Every
  browser plays it and it can be paused. The source files and the script stay outside the
  repository.
- **Files are named by their place:** `public/pet-projects/<id>/1.webp` to `4.webp` and
  `recording.mp4`. Constants need no list of paths; captions are an array in the messages.
- **No `poster` attribute:** a browser loads it at once, even in a hidden panel. Picture 1 lies
  under the video as a lazy `next/image` and is seen until the video plays.
- **The recording plays while it is on the screen** (`IntersectionObserver`); a hidden panel is
  off the screen. With reduced motion only the button starts it.
- **The viewer is a native `<dialog>`**, filled only while open.
- **Detailed view and cards share one hook** for the index.

## Files

- `widgets/projects`: a gallery with thumbnails, a viewer, a recording, an arrow button, a card
  gallery; hooks for the slides and the recording.
- `globals.css`: a width token for the viewer, no scroll under a modal dialog.
- Message files, `public/pet-projects`, `.size-limit.json`, `ai/map.md`.

## Check

- Requests before and after scrolling to the section.
- Keyboard, focus after closing, touch, reduced motion, both themes, 360 to 1440 px, three
  languages, WebKit and Firefox.
- The checks of `AGENTS.md`.
