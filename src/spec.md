# Specification

## Summary
**Goal:** Deliver a responsive single-page web app that wraps and presents https://shylaa.ir inside an in-app container with safe navigation controls, a themed app shell, and basic PWA installability.

**Planned changes:**
- Build a responsive single-page “web-wrapper” view that attempts to load https://shylaa.ir inside an in-app embedded container.
- Add an app shell top bar with the label “shylaa.ir”, Back/Forward/Reload controls, and an “Open in new tab” action that keeps users inside the app unless they choose otherwise.
- Show a loading indicator while embedded content loads, and display a clear fallback state if embedding is blocked (e.g., X-Frame-Options/CSP), including a button to open the site in a new tab.
- Apply a consistent visual theme across the shell UI (header, buttons, loading/empty/error states) using a non-blue/purple primary palette.
- Add PWA essentials: web app manifest, installable icons, and basic service worker registration if supported by the template.

**User-visible outcome:** Users can open the app on desktop or mobile, view shylaa.ir inside the app with navigation controls and loading feedback, see a helpful message if embedding is blocked, and install the app to their home screen as a PWA.
