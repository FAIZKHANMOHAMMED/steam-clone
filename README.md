# Steam Clone — Static Storefront Demo

A self-contained, zero-dependency static Steam storefront built with plain HTML5, CSS3, and vanilla ES6 JavaScript. Works completely offline (open `index.html` directly or serve via any static HTTP server).

## Features

- **Classic Steam Header & Sub-Navigation**: Sticky global nav (`STORE`, `LIBRARY`, `COMMUNITY`, `NEWS`, `ABOUT`, `SUPPORT`), blue gradient store sub-nav with hover mega-menu, live notification popover, account switcher, currency selector (`USD`, `EUR`, `GBP`, `INR`), and wallet balance.
- **Featured & Recommended Carousel**: Wide hero capsule with interactive 2×2 preview thumbnail hover-swap, OS badges, Deck status pill, wishlist/cart quick actions, arrows, dot indicators, and auto-rotation paused on hover.
- **Special Offers Spotlight & Under-\$15 Shelf**: Paginated deals carousel with countdown timers, discount badges, and dynamic currency-aware pricing.
- **Tabbed Catalog + Split Hover Preview Pane**: Filter across *New & Trending*, *Top Sellers*, *Popular Upcoming*, *Specials*, *Free to Play*, and 13 genres/tags with sorting controls. Hovering any game row highlights it in classic steel-blue and updates the sticky right-hand preview card.
- **Full Game Store Pages (`#game/<id>`)**: Breadcrumbs, wishlist/follow/ignore toggles, interactive media gallery with simulated Ken Burns trailer playback and optional Web Audio ambient drone, edition picker, system requirements (`Minimum` / `Recommended`), and interactive customer reviews with voting and a persistent review composer.
- **Game Library**: Split-pane library view with live search, filter pills (`All`, `Installed`, `Favs`), simulated Install/Uninstall, Launch/Stop sessions with elapsed playtime tracking, favorite toggles, and achievement showcase bars.
- **Wishlist & Shopping Cart Drawer**: Rank reordering (`▲`/`▼`), discount filtering, slide-over cart drawer with promo code `WINTER10` (extra 10% off), demo wallet top-up, and simulated checkout adding purchased games directly into your Library.
- **Community Hub, News, About & Support**: Screenshot gallery with lightbox modal and likes, player review feed, readable news article modals, platform stats, and searchable FAQ accordion.
- **Live Instant Search & Keyboard Shortcuts**: Press `/` to search, `←`/`→` to navigate the featured carousel, and `Esc` to close modals/drawers/dropdowns.

## Running Locally

Open `index.html` directly in your browser, or serve locally:

```bash
cd steam-clone
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

> **Note:** All game titles, studios, reviews, and local artworks are original placeholders created for this static demo. No real transactions or external network calls occur.
