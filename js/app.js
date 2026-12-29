/* ==========================================================================
   Steam Static Storefront Demo — Interactive Application Controller
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.STEAM_DATA;
  const STORAGE_KEY = "steam_static_demo_v1";

  // SVG icons for OS badges (inline so zero external dependencies)
  const OS_ICONS = {
    win: `<svg viewBox="0 0 16 16" aria-label="Windows" title="Windows"><path fill="currentColor" d="M1 2.9 6.8 2v5.6H1V2.9zm6.6-1L15 .8v6.8H7.6V1.9zM1 8.4h5.8V14L1 13.1V8.4zm6.6 0H15v6.8l-7.4-1.1V8.4z"/></svg>`,
    mac: `<svg viewBox="0 0 16 16" aria-label="macOS" title="macOS"><path fill="currentColor" d="M11.6 8.5c0-1.6 1.3-2.4 1.4-2.5-.8-1.1-2-1.3-2.4-1.3-1-.1-2 .6-2.5.6-.5 0-1.3-.6-2.1-.6-1.1 0-2.1.6-2.6 1.6-1.1 2-.3 4.9.8 6.5.5.8 1.2 1.6 2 1.6.8 0 1.1-.5 2.1-.5s1.2.5 2.1.5c.9 0 1.4-.8 1.9-1.6.6-.9.9-1.7.9-1.8-.1 0-1.6-.6-1.6-2.5zM9.9 3.6c.4-.5.7-1.2.6-1.9-.6 0-1.4.4-1.8.9-.4.4-.7 1.2-.6 1.9.7 0 1.4-.4 1.8-.9z"/></svg>`,
    linux: `<svg viewBox="0 0 16 16" aria-label="Linux / SteamOS" title="Linux / SteamOS"><path fill="currentColor" d="M8 1.2c-1.8 0-3 1.4-3 3.4 0 1 .2 1.7-.4 2.7-.6 1-1.6 2.5-1.6 4.1 0 1.5.9 2.5 2.3 2.8.5.1.9.6 1.4.6h2.6c.5 0 .9-.5 1.4-.6 1.4-.3 2.3-1.3 2.3-2.8 0-1.6-1-3.1-1.6-4.1-.6-1-.4-1.7-.4-2.7 0-2-1.2-3.4-3-3.4zm-1 3.3a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2zm2 0a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2zM8 6.3c.7 0 1.3.4 1.3.8S8.7 8 8 8s-1.3-.4-1.3-.9.6-.8 1.3-.8zm0 2.5c1.5 0 2.7 1.4 2.7 3.1 0 .8-.5 1.3-1.2 1.3H6.5c-.7 0-1.2-.5-1.2-1.3 0-1.7 1.2-3.1 2.7-3.1z"/></svg>`
  };

  // Visual crop presets so each game's 4 preview shots feel varied even offline
  const SHOT_VARIANTS = [
    { label: "Key Art", style: "object-position:center center;filter:none;" },
    { label: "Close-Up", style: "transform-origin:18% 58%;transform:scale(1.68);filter:contrast(1.1) saturate(1.14);" },
    { label: "Atmosphere", style: "transform-origin:84% 22%;transform:scale(1.62);filter:brightness(1.06) hue-rotate(-14deg) saturate(1.08);" },
    { label: "Cinematic Detail", style: "transform-origin:52% 84%;transform:scale(1.55);filter:contrast(1.12) brightness(0.92);" }
  ];

  // =========================================================================
  // Persistent State
  // =========================================================================
  const defaultState = {
    activeProfileId: "kestrel",
    wallets: { kestrel: 64.5, sable: 118.0, rook: 29.75 },
    currency: "USD",
    owned: ["verdant-keep", "clockwork-abyss", "skybridge-relay"],
    installed: ["verdant-keep", "clockwork-abyss"],
    favorites: ["verdant-keep"],
    playtimeMins: { "verdant-keep": 1840, "clockwork-abyss": 645, "skybridge-relay": 320 },
    lastPlayed: { "verdant-keep": "Yesterday", "clockwork-abyss": "Dec 21, 2026", "skybridge-relay": "Nov 18, 2026" },
    wishlist: ["iron-horizon", "glass-blade", "velvet-nocturne"],
    followed: ["glass-blade"],
    ignored: [],
    cart: [{ gameId: "neon-drift-99", editionIdx: 0 }],
    promoCode: "",
    recentlyViewed: ["iron-horizon", "ashen-crown"],
    customReviews: [],
    reviewVotes: {},
    communityLikes: {},
    notifications: DATA.initialNotifications.map(n => ({ ...n })),
    bannerDismissed: false
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        wallets: { ...defaultState.wallets, ...(parsed.wallets || {}) },
        playtimeMins: { ...defaultState.playtimeMins, ...(parsed.playtimeMins || {}) },
        lastPlayed: { ...defaultState.lastPlayed, ...(parsed.lastPlayed || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }

  // Ephemeral UI state
  let currentView = "store";
  let currentGameId = null;
  let featuredIdx = 0;
  let featuredThumbIdx = 0;
  let featuredTimer = null;
  let specialsPage = 0;
  let activeCatalogTab = "trending";
  let activeGenreFilter = null;
  let catalogSort = "featured";
  let hoveredGameId = null;
  let selectedLibGameId = state.owned[0] || null;
  let libFilter = "all";
  let libSearch = "";
  let runningGameId = null;
  let runningStartedAt = 0;
  let runningTicker = null;
  let trailerTimer = null;
  let trailerPlaying = false;
  let trailerProgress = 0;
  let wishlistSort = "rank";
  let wishlistOnlySale = false;
  let communityTab = "screenshots";
  let activeAudioCtx = null;
  let activeOsc = null;
  let dqQueue = [];
  let dqIndex = 0;
  let searchFocusIdx = -1;
  let countdownEnd = Date.now() + (6 * 86400 + 14 * 3600 + 22 * 60 + 8) * 1000;

  // =========================================================================
  // Helpers
  // =========================================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function getGame(id) {
    return DATA.games.find(g => g.id === id) || null;
  }

  function getProfile() {
    return DATA.profiles.find(p => p.id === state.activeProfileId) || DATA.profiles[0];
  }

  function getWalletUsd() {
    const p = getProfile();
    return Number(state.wallets[p.id] ?? p.walletUsd);
  }

  function finalUsd(game, editionIdx = 0) {
    if (game.isFree) return 0;
    const ed = (game.editions && game.editions[editionIdx]) || { addUsd: 0 };
    const base = game.priceUsd + ed.addUsd;
    return game.discount > 0 ? +(base * (1 - game.discount / 100)).toFixed(2) : +base.toFixed(2);
  }

  function listUsd(game, editionIdx = 0) {
    if (game.isFree) return 0;
    const ed = (game.editions && game.editions[editionIdx]) || { addUsd: 0 };
    return +(game.priceUsd + ed.addUsd).toFixed(2);
  }

  function fmtMoney(usd) {
    const cur = DATA.currencies[state.currency] || DATA.currencies.USD;
    const val = usd * cur.rate;
    return cur.symbol + val.toLocaleString(undefined, {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
  }

  function fmtHours(mins) {
    const hrs = mins / 60;
    return hrs < 1 ? `${mins} min` : `${hrs.toFixed(1)} hrs`;
  }

  function osIconsHtml(osArr) {
    return `<span class="os-icons">${(osArr || []).map(o => OS_ICONS[o] || "").join("")}</span>`;
  }

  function priceBlockHtml(game, { lg = false, editionIdx = 0 } = {}) {
    if (game.isFree) {
      return `<div class="price-block free ${lg ? "lg" : ""}"><span class="price-values"><span class="price-final">Free To Play</span></span></div>`;
    }
    const base = listUsd(game, editionIdx);
    const fin = finalUsd(game, editionIdx);
    if (game.discount > 0) {
      return `
        <div class="price-block ${lg ? "lg" : ""}">
          <span class="discount-pct">-${game.discount}%</span>
          <span class="price-values">
            <span class="price-original">${fmtMoney(base)}</span>
            <span class="price-final">${fmtMoney(fin)}</span>
          </span>
        </div>`;
    }
    return `<div class="price-block plain ${lg ? "lg" : ""}"><span class="price-values"><span class="price-final">${fmtMoney(fin)}</span></span></div>`;
  }

  function showToast(msg, kind = "") {
    const stack = $("#toast-stack");
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function fmtCountdown(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = n => String(n).padStart(2, "0");
    return d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s` : `${pad(h)}:${pad(m)}:${pad(s)}`;
  }

  // =========================================================================
  // Header, Counts, Notifications & Currency
  // =========================================================================
  function syncHeader() {
    const p = getProfile();
    const walletStr = fmtMoney(getWalletUsd());
    $("#header-avatar").textContent = p.initials;
    $("#header-avatar").style.background = p.avatarGrad;
    $("#popover-avatar").textContent = p.initials;
    $("#popover-avatar").style.background = p.avatarGrad;
    $("#header-username").textContent = p.name;
    $("#popover-username").textContent = p.name;
    $("#popover-level").textContent = p.level;
    $("#header-wallet").textContent = walletStr;
    $("#popover-wallet").textContent = walletStr;
    $("#wishlist-count").textContent = state.wishlist.length;
    $("#popover-wishlist-count").textContent = state.wishlist.length;
    $("#cart-count").textContent = state.cart.length;
    $("#currency-select").value = state.currency;
    $("#under-price-label").textContent = (DATA.currencies[state.currency] || DATA.currencies.USD).underPrice;

    const unread = state.notifications.some(n => !n.read);
    $("#notif-dot").hidden = !unread;
    renderNotifications();

    $$(".global-nav-link").forEach(a => {
      const isStoreChild = (currentView === "game" || currentView === "wishlist") && a.dataset.nav === "store";
      a.classList.toggle("active", a.dataset.nav === currentView || isStoreChild);
    });
  }

  function renderNotifications() {
    const list = $("#notif-list");
    list.innerHTML = state.notifications.map(n => `
      <button type="button" class="notif-item ${n.read ? "read" : ""}" data-notif-id="${esc(n.id)}">
        <span>${esc(n.text)}</span>
        <small>${esc(n.time)}</small>
      </button>
    `).join("");
    $$(".notif-item", list).forEach(btn => {
      btn.addEventListener("click", () => {
        const item = state.notifications.find(x => x.id === btn.dataset.notifId);
        if (item) {
          item.read = true;
          saveState();
          syncHeader();
          $("#notif-popover").hidden = true;
          if (item.gameId) openGame(item.gameId);
          else if (item.nav) switchView(item.nav);
        }
      });
    });
  }

  // =========================================================================
  // View Routing (Hash-aware so Back/Forward works cleanly!)
  // =========================================================================
  function switchView(view, opts = {}) {
    stopTrailer();
    currentView = view;
    if (!opts.keepHash) {
      const nextHash = view === "game" && opts.gameId ? `#game/${opts.gameId}` : `#${view}`;
      if (location.hash !== nextHash) history.pushState(null, "", nextHash);
    }

    $$(".view-section").forEach(sec => {
      const match = sec.id === `view-${view}`;
      sec.hidden = !match;
      sec.classList.toggle("active", match);
    });

    $("#store-subnav-shell").hidden = view === "library";
    $("#global-nav").classList.remove("open");
    $("#mobile-menu-btn").setAttribute("aria-expanded", "false");

    syncHeader();

    if (view === "store") renderStore();
    else if (view === "game" && opts.gameId) renderGameDetail(opts.gameId);
    else if (view === "library") renderLibrary();
    else if (view === "wishlist") renderWishlist();
    else if (view === "community") renderCommunity();
    else if (view === "news") renderNews();
    else if (view === "about") renderAbout();
    else if (view === "support") renderSupport();

    if (!opts.noScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openGame(gameId) {
    if (!getGame(gameId)) return;
    currentGameId = gameId;
    state.recentlyViewed = [gameId, ...state.recentlyViewed.filter(id => id !== gameId)].slice(0, 5);
    saveState();
    switchView("game", { gameId });
  }

  function applyHashRoute() {
    const hash = location.hash.replace(/^#/, "");
    if (!hash || hash === "store") switchView("store", { keepHash: true, noScroll: true });
    else if (hash.startsWith("game/")) {
      const id = hash.slice(5);
      if (getGame(id)) {
        currentGameId = id;
        switchView("game", { gameId: id, keepHash: true, noScroll: true });
      } else switchView("store", { keepHash: true, noScroll: true });
    } else if (["library", "wishlist", "community", "news", "about", "support"].includes(hash)) {
      switchView(hash, { keepHash: true, noScroll: true });
    } else {
      switchView("store", { keepHash: true, noScroll: true });
    }
  }

  // =========================================================================
  // Store Actions (Cart, Wishlist, Follow, Ignore)
  // =========================================================================
  function addToCart(gameId, editionIdx = 0) {
    const game = getGame(gameId);
    if (!game) return;
    if (game.isFree) {
      if (!state.owned.includes(gameId)) {
        state.owned.unshift(gameId);
        state.playtimeMins[gameId] = state.playtimeMins[gameId] || 0;
        state.lastPlayed[gameId] = "Never";
        saveState();
        syncHeader();
      }
      showToast(`${game.title} added to your Library!`, "success");
      switchView("library");
      selectedLibGameId = gameId;
      renderLibrary();
      return;
    }
    if (state.owned.includes(gameId)) {
      showToast(`You already own ${game.title}. Opening Library.`, "warn");
      selectedLibGameId = gameId;
      switchView("library");
      return;
    }
    const existing = state.cart.find(c => c.gameId === gameId);
    if (existing) {
      existing.editionIdx = editionIdx;
      showToast(`${game.title} is already in your cart — opening cart.`);
    } else {
      state.cart.push({ gameId, editionIdx });
      showToast(`Added ${game.title} to your cart!`, "success");
    }
    saveState();
    syncHeader();
    openCartDrawer();
  }

  function removeFromCart(gameId) {
    state.cart = state.cart.filter(c => c.gameId !== gameId);
    saveState();
    syncHeader();
    renderCart();
  }

  function toggleWishlist(gameId) {
    const game = getGame(gameId);
    if (!game) return;
    const idx = state.wishlist.indexOf(gameId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed ${game.title} from wishlist.`);
    } else {
      state.wishlist.push(gameId);
      showToast(`Added ${game.title} to your wishlist!`, "success");
    }
    saveState();
    syncHeader();
    if (currentView === "game" && currentGameId === gameId) renderGameDetail(gameId, { keepScroll: true });
    if (currentView === "wishlist") renderWishlist();
    if (currentView === "store") {
      renderFeatured();
      renderCatalogPreview(hoveredGameId);
    }
  }

  function jumpToCatalog({ tab, genre } = {}) {
    if (currentView !== "store") switchView("store", { noScroll: true });
    if (tab) {
      activeCatalogTab = tab;
      activeGenreFilter = null;
    }
    if (genre !== undefined) {
      activeGenreFilter = genre;
    }
    renderCatalog();
    renderSidebarGenres();
    const band = $("#catalog-band");
    if (band) band.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // =========================================================================
  // Store Home Rendering
  // =========================================================================
  function renderStore() {
    $("#seasonal-banner").hidden = !!state.bannerDismissed;
    renderSidebarGenres();
    renderRecentlyViewed();
    renderFeatured();
    startFeaturedAuto();
    renderSpecials();
    renderCategoryTiles();
    renderCommunitySpotlight();
    renderUnderPriceShelf();
    renderCatalog();
  }

  function renderSidebarGenres() {
    const wrap = $("#sidebar-genres");
    wrap.innerHTML = DATA.genres.map(g => `
      <button type="button" class="sidebar-link ${activeGenreFilter === g ? "active" : ""}" data-genre="${esc(g)}">${esc(g)}</button>
    `).join("");
    $$("[data-genre]", wrap).forEach(btn => {
      btn.addEventListener("click", () => jumpToCatalog({ genre: btn.dataset.genre }));
    });
  }

  function renderRecentlyViewed() {
    const grp = $("#recently-viewed-group");
    const list = $("#recently-viewed-list");
    const items = state.recentlyViewed.map(getGame).filter(Boolean).slice(0, 4);
    grp.hidden = items.length === 0;
    list.innerHTML = items.map(g => `
      <button type="button" class="recent-item" data-open-game="${esc(g.id)}">
        <img src="${esc(g.image)}" alt="${esc(g.title)}" />
        <span>${esc(g.title)}</span>
      </button>
    `).join("");
    $$("[data-open-game]", list).forEach(btn => {
      btn.addEventListener("click", () => openGame(btn.dataset.openGame));
    });
  }

  function getFeaturedGames() {
    return DATA.games.filter(g => g.featured);
  }

  function renderFeatured() {
    const items = getFeaturedGames();
    if (!items.length) return;
    featuredIdx = ((featuredIdx % items.length) + items.length) % items.length;
    const game = items[featuredIdx];
    const variant = SHOT_VARIANTS[featuredThumbIdx] || SHOT_VARIANTS[0];
    const isOwned = state.owned.includes(game.id);
    const isWished = state.wishlist.includes(game.id);

    $("#featured-stage").innerHTML = `
      <div class="featured-media" data-open-game="${esc(game.id)}">
        <img src="${esc(game.image)}" alt="${esc(game.title)} key art" style="${variant.style}" />
        <div class="featured-media-overlay">
          <div class="featured-badge-row">
            ${game.deckStatus === "Verified" ? `<span class="hero-tag-pill">✓ Deck Verified</span>` : ""}
            <span class="hero-tag-pill">${esc(game.reviewLabel)} (${game.reviewScore}%)</span>
          </div>
          <span class="hero-tag-pill">${esc(variant.label)}</span>
        </div>
      </div>
      <div class="featured-info">
        <h3 class="featured-title" data-open-game="${esc(game.id)}">${esc(game.title)}</h3>
        <div class="featured-thumbs">
          ${SHOT_VARIANTS.map((sv, i) => `
            <button type="button" class="featured-thumb-btn ${i === featuredThumbIdx ? "active" : ""}" data-thumb-idx="${i}" aria-label="Preview ${esc(sv.label)}">
              <img src="${esc(game.image)}" alt="" style="${sv.style}" />
            </button>
          `).join("")}
        </div>
        <div class="featured-status">
          <div class="featured-reason">${esc(game.tagline)}</div>
          <div class="featured-subtags">
            ${game.tags.slice(0, 4).map(t => `<span class="mini-tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="featured-bottom">
            ${priceBlockHtml(game)}
            <div class="featured-actions-inline">
              ${osIconsHtml(game.os)}
              <button type="button" class="btn-steam-dark" style="padding:4px 8px;font-size:11px;" data-wish-btn="${esc(game.id)}" title="${isWished ? "Remove from Wishlist" : "Add to Wishlist"}">${isWished ? "★" : "☆"}</button>
              <button type="button" class="btn-steam-green" style="padding:4px 10px;font-size:11px;" data-buy-btn="${esc(game.id)}">${isOwned ? "In Library" : game.isFree ? "Play Free" : "Add to Cart"}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    $("#featured-dots").innerHTML = items.map((g, i) => `
      <button type="button" class="carousel-dot ${i === featuredIdx ? "active" : ""}" role="tab" aria-selected="${i === featuredIdx}" aria-label="${esc(g.title)}" data-feat-dot="${i}"></button>
    `).join("");

    $$("[data-open-game]", $("#featured-stage")).forEach(el => el.addEventListener("click", () => openGame(el.dataset.openGame)));
    $$("[data-wish-btn]", $("#featured-stage")).forEach(el => el.addEventListener("click", e => { e.stopPropagation(); toggleWishlist(el.dataset.wishBtn); }));
    $$("[data-buy-btn]", $("#featured-stage")).forEach(el => el.addEventListener("click", e => { e.stopPropagation(); addToCart(el.dataset.buyBtn); }));
    $$("[data-thumb-idx]", $("#featured-stage")).forEach(btn => {
      const swap = () => {
        featuredThumbIdx = Number(btn.dataset.thumbIdx);
        const img = $(".featured-media img");
        if (img) img.style.cssText = SHOT_VARIANTS[featuredThumbIdx].style;
        $$(".featured-thumb-btn", $("#featured-stage")).forEach((b, i) => b.classList.toggle("active", i === featuredThumbIdx));
      };
      btn.addEventListener("mouseenter", swap);
      btn.addEventListener("click", swap);
    });
    $$("[data-feat-dot]", $("#featured-dots")).forEach(dot => {
      dot.addEventListener("click", () => {
        featuredIdx = Number(dot.dataset.featDot);
        featuredThumbIdx = 0;
        renderFeatured();
        startFeaturedAuto();
      });
    });
  }

  function startFeaturedAuto() {
    clearInterval(featuredTimer);
    featuredTimer = setInterval(() => {
      if (currentView !== "store") return;
      featuredIdx++;
      featuredThumbIdx = 0;
      renderFeatured();
    }, 7500);
  }

  function renderSpecials() {
    const deals = DATA.games.filter(g => g.discount > 0);
    const pageSize = 3;
    const totalPages = Math.max(1, Math.ceil(deals.length / pageSize));
    specialsPage = ((specialsPage % totalPages) + totalPages) % totalPages;
    const slice = deals.slice(specialsPage * pageSize, specialsPage * pageSize + pageSize);

    $("#specials-grid").innerHTML = slice.map(g => `
      <article class="special-card" data-open-game="${esc(g.id)}">
        <div class="special-card-img">
          <img src="${esc(g.image)}" alt="${esc(g.title)}" />
          <span class="deal-ribbon">${esc(g.dealLabel || "SPECIAL OFFER")}</span>
        </div>
        <div class="special-card-body">
          <div class="special-card-title">${esc(g.title)}</div>
          <div class="special-card-desc">${esc(g.genres.slice(0, 3).join(" • "))}</div>
          <div class="special-card-foot">
            <span class="deal-timer" data-deal-hours="${g.dealHours || 24}">Offer ends in ${g.dealHours || 24}h</span>
            ${priceBlockHtml(g)}
          </div>
        </div>
      </article>
    `).join("");

    $("#specials-dots").innerHTML = Array.from({ length: totalPages }, (_, i) => `
      <button type="button" class="carousel-dot ${i === specialsPage ? "active" : ""}" data-spec-dot="${i}" aria-label="Deals page ${i + 1}"></button>
    `).join("");

    $$("[data-open-game]", $("#specials-grid")).forEach(card => card.addEventListener("click", () => openGame(card.dataset.openGame)));
    $$("[data-spec-dot]", $("#specials-dots")).forEach(dot => dot.addEventListener("click", () => {
      specialsPage = Number(dot.dataset.specDot);
      renderSpecials();
    }));
  }

  function renderCategoryTiles() {
    const grid = $("#category-tiles-grid");
    grid.innerHTML = DATA.categoryTiles.map(t => `
      <button type="button" class="category-tile" style="--tile-grad:${t.grad}" data-tile-genre="${esc(t.filterGenre)}">
        <img src="${esc(t.image)}" alt="" />
        <span>${esc(t.label)}</span>
      </button>
    `).join("");
    $$("[data-tile-genre]", grid).forEach(btn => {
      btn.addEventListener("click", () => jumpToCatalog({ genre: btn.dataset.tileGenre }));
    });
  }

  function renderCommunitySpotlight() {
    const g = getGame("verdant-keep");
    const rev = g.reviews[0];
    $("#community-spotlight").innerHTML = `
      <img src="${esc(g.image)}" alt="${esc(g.title)}" data-open-game="${esc(g.id)}" />
      <div>
        <div class="spotlight-meta">
          <span class="spotlight-badge">★ Community Recommends</span>
          <strong>${esc(g.title)}</strong>
          <span>• ${esc(rev.author)} (${rev.hours} hrs on record)</span>
        </div>
        <p class="spotlight-quote">“${esc(rev.text)}”</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${priceBlockHtml(g)}
          <button type="button" class="btn-steam-dark" data-open-game="${esc(g.id)}">View Store Page</button>
          <button type="button" class="btn-steam-green" data-buy-spot="${esc(g.id)}">${state.owned.includes(g.id) ? "In Your Library" : "Add to Cart"}</button>
        </div>
      </div>
    `;
    $$("[data-open-game]", $("#community-spotlight")).forEach(el => el.addEventListener("click", () => openGame(el.dataset.openGame)));
    $$("[data-buy-spot]", $("#community-spotlight")).forEach(el => el.addEventListener("click", () => addToCart(el.dataset.buySpot)));
  }

  function renderUnderPriceShelf() {
    const limit = (DATA.currencies[state.currency] || DATA.currencies.USD).underLimitUsd;
    const items = DATA.games.filter(g => !g.isFree && finalUsd(g) <= limit).slice(0, 4);
    $("#under10-grid").innerHTML = items.map(g => `
      <article class="mini-game-card" data-open-game="${esc(g.id)}">
        <img src="${esc(g.image)}" alt="${esc(g.title)}" />
        <div class="mini-game-body">
          <div class="mini-game-title">${esc(g.title)}</div>
          <div class="mini-game-foot">
            ${osIconsHtml(g.os)}
            ${priceBlockHtml(g)}
          </div>
        </div>
      </article>
    `).join("");
    $$("[data-open-game]", $("#under10-grid")).forEach(el => el.addEventListener("click", () => openGame(el.dataset.openGame)));
  }

  function getFilteredCatalog() {
    let list = [...DATA.games];
    if (activeGenreFilter) {
      list = list.filter(g =>
        g.genres.includes(activeGenreFilter) ||
        g.tags.includes(activeGenreFilter) ||
        (activeGenreFilter === "Deck Verified" && g.deckStatus === "Verified")
      );
    } else if (activeCatalogTab !== "all") {
      list = list.filter(g => g.tabs.includes(activeCatalogTab));
    }

    if (catalogSort === "rating") list.sort((a, b) => b.reviewScore - a.reviewScore);
    else if (catalogSort === "price-asc") list.sort((a, b) => finalUsd(a) - finalUsd(b));
    else if (catalogSort === "price-desc") list.sort((a, b) => finalUsd(b) - finalUsd(a));
    else if (catalogSort === "discount") list.sort((a, b) => b.discount - a.discount);
    else if (catalogSort === "release") list.sort((a, b) => b.releaseSort - a.releaseSort);

    return list;
  }

  function renderCatalog() {
    $$(".catalog-tab").forEach(tab => {
      tab.classList.toggle("active", !activeGenreFilter && tab.dataset.tab === activeCatalogTab);
    });
    const filterBar = $("#active-filter-bar");
    filterBar.hidden = !activeGenreFilter;
    if (activeGenreFilter) $("#active-filter-chip").textContent = activeGenreFilter;

    const list = getFilteredCatalog();
    $("#catalog-result-count").textContent = `Showing ${list.length} ${list.length === 1 ? "title" : "titles"}`;

    const rows = $("#catalog-rows");
    if (!list.length) {
      rows.innerHTML = `<div class="empty-state"><h3>No matching titles</h3><p>Try clearing the genre filter to explore the full catalog.</p><button type="button" class="btn-steam-blue" id="reset-catalog-btn">Reset Filters</button></div>`;
      const rb = $("#reset-catalog-btn");
      if (rb) rb.addEventListener("click", () => { activeGenreFilter = null; renderCatalog(); renderSidebarGenres(); });
      $("#catalog-preview").innerHTML = `<p style="margin:0;color:#203040;font-size:13px;">Select a title to preview reviews and screenshots.</p>`;
      return;
    }

    if (!hoveredGameId || !list.some(g => g.id === hoveredGameId)) {
      hoveredGameId = list[0].id;
    }

    rows.innerHTML = list.map(g => {
      const owned = state.owned.includes(g.id);
      return `
        <div class="catalog-row ${g.id === hoveredGameId ? "active" : ""}" data-row-game="${esc(g.id)}" tabindex="0">
          <img src="${esc(g.image)}" alt="${esc(g.title)}" />
          <div class="catalog-row-main">
            <div class="catalog-row-title">${esc(g.title)}</div>
            <div class="catalog-row-sub">
              ${osIconsHtml(g.os)}
              <span class="catalog-row-tags">${esc(g.tags.slice(0, 4).join(", "))}</span>
            </div>
          </div>
          <div class="catalog-row-right">
            ${owned ? `<span class="owned-pill">In Library</span>` : ""}
            ${priceBlockHtml(g)}
          </div>
        </div>`;
    }).join("");

    $$(".catalog-row", rows).forEach(row => {
      const gid = row.dataset.rowGame;
      row.addEventListener("mouseenter", () => {
        if (hoveredGameId === gid) return;
        hoveredGameId = gid;
        $$(".catalog-row", rows).forEach(r => r.classList.toggle("active", r.dataset.rowGame === gid));
        renderCatalogPreview(gid);
      });
      row.addEventListener("focus", () => {
        hoveredGameId = gid;
        $$(".catalog-row", rows).forEach(r => r.classList.toggle("active", r.dataset.rowGame === gid));
        renderCatalogPreview(gid);
      });
      row.addEventListener("click", () => openGame(gid));
      row.addEventListener("keydown", e => { if (e.key === "Enter") openGame(gid); });
    });

    renderCatalogPreview(hoveredGameId);
  }

  function renderCatalogPreview(gameId) {
    const g = getGame(gameId);
    const panel = $("#catalog-preview");
    if (!g) return;
    const isMixed = g.reviewScore > 0 && g.reviewScore < 80;
    const owned = state.owned.includes(g.id);
    const wished = state.wishlist.includes(g.id);

    panel.innerHTML = `
      <h3 class="preview-title">${esc(g.title)}</h3>
      <div class="preview-review-box ${isMixed ? "mixed" : ""}">
        Overall user reviews:<br />
        <strong>${esc(g.reviewLabel)}</strong>
        ${g.reviewCount ? ` (${g.reviewCount.toLocaleString()} reviews)` : ""}
      </div>
      <div class="preview-tags">
        ${g.tags.slice(0, 5).map(t => `<span class="preview-tag">${esc(t)}</span>`).join("")}
      </div>
      <div class="preview-shot-stack">
        ${SHOT_VARIANTS.slice(0, 3).map(sv => `
          <div class="preview-shot">
            <img src="${esc(g.image)}" alt="${esc(g.title)} ${esc(sv.label)}" style="${sv.style}" />
          </div>
        `).join("")}
      </div>
      <div class="preview-actions">
        <button type="button" class="btn-steam-green" data-prev-buy="${esc(g.id)}">${owned ? "Open Library" : g.isFree ? "Play Free" : "Add to Cart"}</button>
        <button type="button" class="btn-steam-dark" data-prev-wish="${esc(g.id)}">${wished ? "Wishlisted" : "+ Wishlist"}</button>
      </div>
      <button type="button" class="btn-steam-dark" style="width:100%;font-size:12px;" data-prev-open="${esc(g.id)}">View Store Page →</button>
    `;

    $("[data-prev-buy]", panel).addEventListener("click", () => addToCart(g.id));
    $("[data-prev-wish]", panel).addEventListener("click", () => toggleWishlist(g.id));
    $("[data-prev-open]", panel).addEventListener("click", () => openGame(g.id));
  }

  // =========================================================================
  // Game Detail Store Page
  // =========================================================================
  function getAllReviewsForGame(game) {
    const custom = state.customReviews.filter(r => r.gameId === game.id);
    return [...custom, ...game.reviews];
  }

  function renderGameDetail(gameId, opts = {}) {
    const g = getGame(gameId);
    if (!g) return switchView("store");

    const owned = state.owned.includes(g.id);
    const wished = state.wishlist.includes(g.id);
    const followed = state.followed.includes(g.id);
    const ignored = state.ignored.includes(g.id);
    let selectedEdition = 0;
    let specMode = "min";
    let reviewFilter = "all";
    let composePos = true;

    const allReviews = getAllReviewsForGame(g);
    const related = DATA.games.filter(x => x.id !== g.id && x.genres.some(gn => g.genres.includes(gn))).slice(0, 4);

    const container = $("#game-detail-container");
    container.innerHTML = `
      <div class="game-page-wrap">
        <div class="breadcrumb-bar">
          <button type="button" data-bc-home>All Games</button>
          <span>›</span>
          <button type="button" data-bc-genre="${esc(g.genres[0])}">${esc(g.genres[0])}</button>
          <span>›</span>
          <span style="color:#e5ecf2;">${esc(g.title)}</span>
        </div>

        <div class="game-page-header">
          <h1 class="game-page-title">${esc(g.title)}</h1>
          <div class="game-page-top-actions">
            <button type="button" class="btn-steam-dark ${wished ? "active" : ""}" id="gd-wish-btn">${wished ? "✓ On Your Wishlist" : "Add to your wishlist"}</button>
            <button type="button" class="btn-steam-dark ${followed ? "active" : ""}" id="gd-follow-btn">${followed ? "✓ Following" : "Follow"}</button>
            <button type="button" class="btn-steam-dark ${ignored ? "active" : ""}" id="gd-ignore-btn">${ignored ? "Ignored" : "Ignore"}</button>
            <button type="button" class="btn-steam-dark" id="gd-share-btn">Share Link</button>
          </div>
        </div>

        <div class="game-hero-grid">
          <div>
            <div class="media-stage-box" id="gd-media-stage">
              <img id="gd-stage-img" src="${esc(g.image)}" alt="${esc(g.title)}" />
              <div class="trailer-overlay-controls" id="gd-trailer-controls">
                <button type="button" class="trailer-play-btn" id="gd-trailer-toggle">▶ Play Trailer</button>
                <div class="trailer-scrubber" id="gd-scrubber"><div class="trailer-progress" id="gd-progress"></div></div>
                <button type="button" class="trailer-play-btn" id="gd-audio-toggle" title="Toggle subtle synth ambiance">🔇 Audio</button>
              </div>
            </div>
            <div class="media-thumb-strip" id="gd-thumb-strip">
              <button type="button" class="media-thumb active" data-gd-shot="trailer">
                <img src="${esc(g.image)}" alt="Trailer preview" />
                <span class="media-thumb-play">▶</span>
              </button>
              ${SHOT_VARIANTS.map((sv, i) => `
                <button type="button" class="media-thumb" data-gd-shot="${i}">
                  <img src="${esc(g.image)}" alt="${esc(sv.label)}" style="${sv.style}" />
                </button>
              `).join("")}
            </div>
          </div>

          <div class="game-glance-col">
            <img class="game-glance-banner" src="${esc(g.image)}" alt="${esc(g.title)} capsule" />
            <p class="game-glance-summary">${esc(g.shortDesc)}</p>
            <div class="glance-meta-rows">
              <div class="glance-meta-row">
                <span>Recent Reviews:</span>
                <span class="${g.recentScore >= 80 ? "sentiment-pos" : g.recentScore > 0 ? "sentiment-mixed" : ""}">${esc(g.recentLabel)}</span>
              </div>
              <div class="glance-meta-row">
                <span>All Reviews:</span>
                <span class="${g.reviewScore >= 80 ? "sentiment-pos" : g.reviewScore > 0 ? "sentiment-mixed" : ""}">${esc(g.reviewLabel)} ${g.reviewCount ? `(${g.reviewCount.toLocaleString()})` : ""}</span>
              </div>
              <div class="glance-meta-row"><span>Release Date:</span><span>${esc(g.releaseDate)}</span></div>
              <div class="glance-meta-row"><span>Developer:</span><span style="color:var(--steam-blue);">${esc(g.developer)}</span></div>
              <div class="glance-meta-row"><span>Publisher:</span><span style="color:var(--steam-blue);">${esc(g.publisher)}</span></div>
            </div>
            <div>
              <div style="font-size:11px;color:#6a7d8c;margin-bottom:5px;">Popular user-defined tags for this product:</div>
              <div class="tag-cloud">
                ${g.tags.map(t => `<button type="button" class="tag-chip-btn" data-tag-filter="${esc(t)}">${esc(t)}</button>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="game-body-grid">
          <div>
            <div class="purchase-card">
              <h3>${owned ? `${esc(g.title)} is in your Library` : g.isUpcoming ? `Pre-Purchase ${esc(g.title)}` : g.isFree ? `Play ${esc(g.title)}` : `Buy ${esc(g.title)}`}</h3>
              <div class="purchase-card-sub" id="gd-edition-note">
                ${g.discount > 0 ? `${esc(g.dealLabel)}! Offer ends in ${g.dealHours} hours.` : g.isUpcoming ? `Releases ${esc(g.releaseDate)}. Pre-purchase bonuses included.` : g.isFree ? "Free to play — no purchase required." : "Instant digital demo unlock into your Library."}
              </div>
              ${!owned && g.editions.length > 1 ? `
                <div class="edition-picker" id="gd-edition-picker">
                  ${g.editions.map((ed, i) => `
                    <button type="button" class="edition-btn ${i === 0 ? "active" : ""}" data-ed-idx="${i}">
                      ${esc(ed.name)} ${ed.addUsd > 0 ? `(+${fmtMoney(ed.addUsd)})` : ""}
                    </button>
                  `).join("")}
                </div>
              ` : ""}
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                <div class="purchase-action-bar" id="gd-purchase-bar">
                  ${owned ? `<button type="button" class="btn-steam-blue" id="gd-buy-action">Launch in Library</button>` : `
                    <span id="gd-price-slot">${priceBlockHtml(g, { lg: true, editionIdx: 0 })}</span>
                    <button type="button" class="btn-steam-green" id="gd-buy-action">${g.isFree ? "Play Game" : "Add to Cart"}</button>
                  `}
                </div>
                ${osIconsHtml(g.os)}
              </div>
            </div>

            <div class="detail-section-box">
              <h3>About This Game</h3>
              <p style="color:#d4e0e9;line-height:1.65;margin-top:0;">${esc(g.longDesc)}</p>
              <ul style="padding-left:20px;color:#c7d5e0;line-height:1.7;">
                ${g.features.map(f => `<li>${esc(f)}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-section-box">
              <h3>System Requirements</h3>
              <div class="spec-tabs">
                <button type="button" class="spec-tab active" data-spec="min">Minimum</button>
                <button type="button" class="spec-tab" data-spec="rec">Recommended</button>
              </div>
              <div class="spec-grid" id="gd-spec-grid"></div>
            </div>

            <div class="detail-section-box">
              <h3>Customer Reviews</h3>
              <div class="review-summary-strip">
                <div>
                  <div style="font-size:12px;color:#9bb2c4;">Overall Reviews:</div>
                  <div class="${g.reviewScore >= 80 ? "sentiment-pos" : g.reviewScore > 0 ? "sentiment-mixed" : ""}" style="font-size:20px;">
                    ${esc(g.reviewLabel)} ${g.reviewCount ? `<span style="font-size:13px;color:#9bb2c4;">(${g.reviewCount.toLocaleString()} reviews)</span>` : ""}
                  </div>
                  ${g.reviewScore > 0 ? `<div class="review-meter"><div class="review-meter-fill" style="width:${g.reviewScore}%"></div></div>` : ""}
                </div>
                <button type="button" class="btn-steam-dark" id="gd-toggle-compose">Write a Review</button>
              </div>

              <div class="review-composer" id="gd-review-composer" hidden>
                <strong>Write a review for ${esc(g.title)}</strong>
                <div style="display:flex;gap:8px;margin-top:10px;">
                  <button type="button" class="btn-steam-dark active" id="rc-yes">👍 Recommended</button>
                  <button type="button" class="btn-steam-dark" id="rc-no">👎 Not Recommended</button>
                </div>
                <textarea id="rc-text" placeholder="Share what you liked or disliked about this game..."></textarea>
                <div style="display:flex;justify-content:flex-end;gap:8px;">
                  <button type="button" class="btn-steam-dark" id="rc-cancel">Cancel</button>
                  <button type="button" class="btn-steam-green" id="rc-submit">Post Review</button>
                </div>
              </div>

              <div class="review-filter-row">
                <button type="button" class="btn-steam-dark active" data-rf="all">All (${allReviews.length})</button>
                <button type="button" class="btn-steam-dark" data-rf="pos">Positive</button>
                <button type="button" class="btn-steam-dark" data-rf="neg">Negative</button>
              </div>
              <div id="gd-reviews-list"></div>
            </div>
          </div>

          <aside>
            <div class="deck-badge">
              <span>${g.deckStatus === "Verified" ? "✓" : "ℹ"}</span>
              <span>Steam Deck Compatibility: <strong>${esc(g.deckStatus)}</strong></span>
            </div>

            <div class="side-panel-card">
              <h4>Included Features</h4>
              <div class="feature-list">
                <div class="feature-badge-row">☁ Steam Cloud Saves</div>
                <div class="feature-badge-row">🏆 Steam Achievements (${g.achievements.length})</div>
                <div class="feature-badge-row">🎮 Full Controller Support</div>
                <div class="feature-badge-row">👪 Family Sharing Ready</div>
              </div>
            </div>

            <div class="side-panel-card">
              <h4>Languages Supported</h4>
              <p style="margin:0;font-size:12px;color:#c7d5e0;line-height:1.6;">${esc(g.languages.join(", "))}</p>
            </div>

            <div class="side-panel-card">
              <h4>More Like This</h4>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${related.map(rg => `
                  <button type="button" class="recent-item" style="padding:6px;gap:10px;" data-open-rel="${esc(rg.id)}">
                    <img src="${esc(rg.image)}" alt="${esc(rg.title)}" style="width:92px;height:46px;" />
                    <div style="display:flex;flex-direction:column;gap:3px;min-width:0;flex:1;">
                      <strong style="font-size:12px;color:#e5ecf2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(rg.title)}</strong>
                      ${priceBlockHtml(rg)}
                    </div>
                  </button>
                `).join("")}
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;

    const drawSpecs = () => {
      const s = g.specs[specMode];
      $("#gd-spec-grid").innerHTML = `
        <div><strong>OS</strong>${esc(s.os)}</div>
        <div><strong>Processor</strong>${esc(s.cpu)}</div>
        <div><strong>Memory</strong>${esc(s.ram)}</div>
        <div><strong>Graphics</strong>${esc(s.gpu)}</div>
        <div><strong>Storage</strong>${esc(s.storage)}</div>
      `;
    };
    drawSpecs();

    const drawReviews = () => {
      const list = getAllReviewsForGame(g).filter(r =>
        reviewFilter === "all" ? true : reviewFilter === "pos" ? r.recommended : !r.recommended
      );
      if (!list.length) {
        $("#gd-reviews-list").innerHTML = `<div class="empty-state" style="padding:26px;"><h3>No reviews match this filter</h3><p>Be the first to share your thoughts on ${esc(g.title)}.</p></div>`;
        return;
      }
      $("#gd-reviews-list").innerHTML = list.map(r => {
        const voted = state.reviewVotes[r.id];
        const helpfulCount = r.helpful + (voted === "up" ? 1 : 0);
        return `
          <article class="review-card ${r.recommended ? "" : "negative"}">
            <div class="review-author">
              <span class="avatar-chip">${esc(r.author.slice(0, 2).toUpperCase())}</span>
              <div>
                <div style="font-weight:700;color:#c7d5e0;">${esc(r.author)}</div>
                <div style="color:#8f98a0;font-size:11px;">${r.hours} hrs on record</div>
                <div style="color:#6a7d8c;font-size:11px;">Posted ${esc(r.date)}</div>
              </div>
            </div>
            <div class="review-body">
              <div class="review-verdict ${r.recommended ? "pos" : "neg"}">
                <span>${r.recommended ? "👍 Recommended" : "👎 Not Recommended"}</span>
              </div>
              <p>${esc(r.text)}</p>
              <div class="review-vote-row">
                <span>Was this review helpful?</span>
                <button type="button" class="vote-btn ${voted === "up" ? "active" : ""}" data-vote="up" data-rid="${esc(r.id)}">Yes (${helpfulCount})</button>
                <button type="button" class="vote-btn ${voted === "down" ? "active" : ""}" data-vote="down" data-rid="${esc(r.id)}">No</button>
                <button type="button" class="vote-btn ${voted === "funny" ? "active" : ""}" data-vote="funny" data-rid="${esc(r.id)}">Funny</button>
              </div>
            </div>
          </article>
        `;
      }).join("");

      $$("[data-vote]", $("#gd-reviews-list")).forEach(btn => {
        btn.addEventListener("click", () => {
          const rid = btn.dataset.rid;
          state.reviewVotes[rid] = state.reviewVotes[rid] === btn.dataset.vote ? null : btn.dataset.vote;
          saveState();
          drawReviews();
        });
      });
    };
    drawReviews();

    // Wire events
    $("[data-bc-home]", container).addEventListener("click", () => switchView("store"));
    $("[data-bc-genre]", container).addEventListener("click", e => jumpToCatalog({ genre: e.currentTarget.dataset.bcGenre }));
    $("#gd-wish-btn").addEventListener("click", () => toggleWishlist(g.id));
    $("#gd-follow-btn").addEventListener("click", () => {
      const idx = state.followed.indexOf(g.id);
      if (idx >= 0) { state.followed.splice(idx, 1); showToast(`Unfollowed ${g.title}.`); }
      else { state.followed.push(g.id); showToast(`Now following ${g.title} for updates!`, "success"); }
      saveState();
      renderGameDetail(g.id, { keepScroll: true });
    });
    $("#gd-ignore-btn").addEventListener("click", () => {
      const idx = state.ignored.indexOf(g.id);
      if (idx >= 0) { state.ignored.splice(idx, 1); showToast(`${g.title} restored to recommendations.`); }
      else { state.ignored.push(g.id); showToast(`${g.title} marked as ignored.`, "warn"); }
      saveState();
      renderGameDetail(g.id, { keepScroll: true });
    });
    $("#gd-share-btn").addEventListener("click", async () => {
      const url = location.href;
      try { await navigator.clipboard.writeText(url); showToast("Store link copied to clipboard!", "success"); }
      catch { showToast(`Share link: ${url}`); }
    });
    $("#gd-buy-action").addEventListener("click", () => {
      if (owned) { selectedLibGameId = g.id; switchView("library"); }
      else addToCart(g.id, selectedEdition);
    });
    $$("[data-ed-idx]", container).forEach(btn => {
      btn.addEventListener("click", () => {
        selectedEdition = Number(btn.dataset.edIdx);
        $$("[data-ed-idx]", container).forEach((b, i) => b.classList.toggle("active", i === selectedEdition));
        $("#gd-price-slot").innerHTML = priceBlockHtml(g, { lg: true, editionIdx: selectedEdition });
        $("#gd-edition-note").textContent = g.editions[selectedEdition].note;
      });
    });
    $$("[data-tag-filter]", container).forEach(btn => btn.addEventListener("click", () => jumpToCatalog({ genre: btn.dataset.tagFilter })));
    $$("[data-open-rel]", container).forEach(btn => btn.addEventListener("click", () => openGame(btn.dataset.openRel)));
    $$("[data-spec]", container).forEach(btn => {
      btn.addEventListener("click", () => {
        specMode = btn.dataset.spec;
        $$("[data-spec]", container).forEach(b => b.classList.toggle("active", b === btn));
        drawSpecs();
      });
    });
    $$("[data-rf]", container).forEach(btn => {
      btn.addEventListener("click", () => {
        reviewFilter = btn.dataset.rf;
        $$("[data-rf]", container).forEach(b => b.classList.toggle("active", b === btn));
        drawReviews();
      });
    });

    // Review composer
    $("#gd-toggle-compose").addEventListener("click", () => {
      $("#gd-review-composer").hidden = !$("#gd-review-composer").hidden;
    });
    $("#rc-yes").addEventListener("click", () => { composePos = true; $("#rc-yes").classList.add("active"); $("#rc-no").classList.remove("active"); });
    $("#rc-no").addEventListener("click", () => { composePos = false; $("#rc-no").classList.add("active"); $("#rc-yes").classList.remove("active"); });
    $("#rc-cancel").addEventListener("click", () => { $("#gd-review-composer").hidden = true; });
    $("#rc-submit").addEventListener("click", () => {
      const txt = $("#rc-text").value.trim();
      if (txt.length < 10) return showToast("Please write at least 10 characters for your review.", "warn");
      const p = getProfile();
      state.customReviews.unshift({
        id: "cr-" + Date.now(),
        gameId: g.id,
        author: p.name,
        hours: +((state.playtimeMins[g.id] || 60) / 60).toFixed(1),
        recommended: composePos,
        date: "Just now",
        helpful: 0,
        text: txt
      });
      saveState();
      showToast("Review published! View it here or in Community Hub.", "success");
      renderGameDetail(g.id, { keepScroll: true });
    });

    // Media viewer & simulated trailer
    $$("[data-gd-shot]", container).forEach(btn => {
      btn.addEventListener("click", () => {
        $$("[data-gd-shot]", container).forEach(b => b.classList.toggle("active", b === btn));
        const val = btn.dataset.gdShot;
        const img = $("#gd-stage-img");
        const ctrl = $("#gd-trailer-controls");
        if (val === "trailer") {
          img.style.cssText = "";
          ctrl.hidden = false;
        } else {
          stopTrailer();
          img.style.cssText = SHOT_VARIANTS[Number(val)].style;
          ctrl.hidden = true;
        }
      });
    });

    $("#gd-trailer-toggle").addEventListener("click", () => {
      if (trailerPlaying) stopTrailer();
      else startTrailer();
    });
    $("#gd-scrubber").addEventListener("click", e => {
      const rect = e.currentTarget.getBoundingClientRect();
      trailerProgress = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      $("#gd-progress").style.width = trailerProgress + "%";
    });
    $("#gd-audio-toggle").addEventListener("click", toggleAmbientAudio);

    if (opts.keepScroll) {
      // leave scroll untouched
    }
  }

  function startTrailer() {
    trailerPlaying = true;
    const stage = $("#gd-media-stage");
    const btn = $("#gd-trailer-toggle");
    if (stage) stage.classList.add("playing");
    if (btn) btn.textContent = "❚❚ Pause";
    clearInterval(trailerTimer);
    trailerTimer = setInterval(() => {
      trailerProgress += 0.8;
      if (trailerProgress >= 100) trailerProgress = 0;
      const bar = $("#gd-progress");
      if (bar) bar.style.width = trailerProgress + "%";
    }, 100);
  }

  function stopTrailer() {
    trailerPlaying = false;
    clearInterval(trailerTimer);
    const stage = $("#gd-media-stage");
    const btn = $("#gd-trailer-toggle");
    if (stage) stage.classList.remove("playing");
    if (btn) btn.textContent = "▶ Play Trailer";
    stopAmbientAudio();
  }

  function toggleAmbientAudio() {
    const btn = $("#gd-audio-toggle");
    if (activeOsc) {
      stopAmbientAudio();
      if (btn) btn.textContent = "🔇 Audio";
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      activeAudioCtx = new AudioCtx();
      const osc = activeAudioCtx.createOscillator();
      const gain = activeAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = 110;
      gain.gain.value = 0.03;
      osc.connect(gain);
      gain.connect(activeAudioCtx.destination);
      osc.start();
      activeOsc = osc;
      if (btn) btn.textContent = "🔊 Audio On";
    } catch {
      showToast("Audio unavailable in this browser context.");
    }
  }

  function stopAmbientAudio() {
    if (activeOsc) {
      try { activeOsc.stop(); } catch {}
      activeOsc = null;
    }
    if (activeAudioCtx) {
      try { activeAudioCtx.close(); } catch {}
      activeAudioCtx = null;
    }
  }

  // =========================================================================
  // Library View (Install, Play, Live Playtime Counter, Achievements)
  // =========================================================================
  function renderLibrary() {
    const ownedGames = state.owned.map(getGame).filter(Boolean);
    const filtered = ownedGames.filter(g => {
      if (libFilter === "installed" && !state.installed.includes(g.id)) return false;
      if (libFilter === "favorites" && !state.favorites.includes(g.id)) return false;
      if (libSearch && !g.title.toLowerCase().includes(libSearch.toLowerCase())) return false;
      return true;
    });

    if (!selectedLibGameId || !ownedGames.some(g => g.id === selectedLibGameId)) {
      selectedLibGameId = (filtered[0] || ownedGames[0] || {}).id || null;
    }
    const sel = getGame(selectedLibGameId);

    const wrap = $("#library-container");
    if (!ownedGames.length) {
      wrap.innerHTML = `<div class="page-shell"><div class="empty-state"><h3>Your Library is empty</h3><p>Claim a free game or check out items in your cart.</p><button type="button" class="btn-steam-green" data-go-store>Browse Store</button></div></div>`;
      $("[data-go-store]", wrap).addEventListener("click", () => switchView("store"));
      return;
    }

    const isInst = sel && state.installed.includes(sel.id);
    const isFav = sel && state.favorites.includes(sel.id);
    const isRun = sel && runningGameId === sel.id;
    const achTotal = sel ? sel.achievements.length : 0;
    const achDone = sel ? sel.achievements.filter(a => a.unlocked).length : 0;
    const achPct = achTotal ? Math.round((achDone / achTotal) * 100) : 0;

    wrap.innerHTML = `
      <div class="library-shell">
        <div class="library-frame">
          <aside class="library-sidebar">
            <div class="lib-sidebar-top">
              <input type="search" class="lib-search" id="lib-search" value="${esc(libSearch)}" placeholder="Filter library (${ownedGames.length} games)..." />
              <div class="lib-filter-pills">
                <button type="button" class="lib-filter-pill ${libFilter === "all" ? "active" : ""}" data-lf="all">All</button>
                <button type="button" class="lib-filter-pill ${libFilter === "installed" ? "active" : ""}" data-lf="installed">Installed</button>
                <button type="button" class="lib-filter-pill ${libFilter === "favorites" ? "active" : ""}" data-lf="favorites">★ Favs</button>
              </div>
            </div>
            <div class="lib-list">
              ${filtered.map(g => `
                <button type="button" class="lib-game-item ${g.id === selectedLibGameId ? "active" : ""}" data-lib-pick="${esc(g.id)}">
                  <img src="${esc(g.image)}" alt="" />
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(g.title)}</span>
                  ${state.installed.includes(g.id) ? `<span class="lib-installed-dot" title="Installed"></span>` : ""}
                </button>
              `).join("") || `<div style="padding:14px;font-size:12px;color:#8f98a0;">No games match filter.</div>`}
            </div>
          </aside>

          <div class="library-main">
            ${sel ? `
              <div class="lib-hero">
                <img src="${esc(sel.image)}" alt="${esc(sel.title)}" />
                <h2 class="lib-hero-title">${esc(sel.title)}</h2>
              </div>
              <div class="lib-action-strip">
                <button type="button" class="lib-play-btn ${isRun ? "running" : !isInst ? "install" : ""}" id="lib-primary-btn">
                  ${isRun ? "■ STOP" : isInst ? "▶ PLAY" : "⬇ INSTALL"}
                </button>
                <div class="lib-stat"><span>Last Played</span><strong>${isRun ? "Running now" : esc(state.lastPlayed[sel.id] || "Never")}</strong></div>
                <div class="lib-stat"><span>Play Time</span><strong id="lib-playtime-val">${fmtHours(state.playtimeMins[sel.id] || 0)}</strong></div>
                <div class="lib-stat"><span>Achievements</span><strong>${achDone} / ${achTotal}</strong></div>
                <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn-steam-dark ${isFav ? "active" : ""}" id="lib-fav-btn">${isFav ? "★ Favorited" : "☆ Favorite"}</button>
                  <button type="button" class="btn-steam-dark" id="lib-store-btn">Store Page</button>
                  ${isInst ? `<button type="button" class="btn-steam-danger" id="lib-uninstall-btn">Uninstall</button>` : ""}
                </div>
              </div>
              <div class="lib-body">
                <div>
                  <h3 style="margin:0 0 6px;color:#fff;font-size:15px;">Achievements (${achPct}%)</h3>
                  <div class="achievement-bar"><div class="achievement-bar-fill" style="width:${achPct}%"></div></div>
                  <div class="achievement-grid">
                    ${sel.achievements.map(a => `
                      <div class="ach-card ${a.unlocked ? "" : "locked"}">
                        <span class="ach-icon">${a.icon}</span>
                        <div>
                          <div style="font-weight:600;color:#e5ecf2;">${esc(a.title)}</div>
                          <div style="color:#8f98a0;font-size:11px;">${esc(a.desc)}</div>
                        </div>
                      </div>
                    `).join("") || `<p style="color:#8f98a0;font-size:13px;">Achievements unlock upon release.</p>`}
                  </div>
                </div>
                <div class="side-panel-card" style="margin:0;">
                  <h4>Game Info</h4>
                  <p style="font-size:12px;color:#c7d5e0;margin:0 0 10px;">${esc(sel.shortDesc)}</p>
                  <div style="font-size:11px;color:#8f98a0;line-height:1.8;">
                    <div><strong>Developer:</strong> ${esc(sel.developer)}</div>
                    <div><strong>Deck Status:</strong> ${esc(sel.deckStatus)}</div>
                    <div><strong>Genres:</strong> ${esc(sel.genres.join(", "))}</div>
                    <div><strong>Cloud Sync:</strong> Up to date</div>
                  </div>
                </div>
              </div>
            ` : ""}
          </div>
        </div>
      </div>
    `;

    $("#lib-search").addEventListener("input", e => {
      libSearch = e.target.value;
      renderLibrary();
      const inp = $("#lib-search");
      inp.focus();
      inp.setSelectionRange(libSearch.length, libSearch.length);
    });
    $$("[data-lf]", wrap).forEach(b => b.addEventListener("click", () => { libFilter = b.dataset.lf; renderLibrary(); }));
    $$("[data-lib-pick]", wrap).forEach(b => b.addEventListener("click", () => { selectedLibGameId = b.dataset.libPick; renderLibrary(); }));

    if (sel) {
      $("#lib-fav-btn").addEventListener("click", () => {
        const idx = state.favorites.indexOf(sel.id);
        if (idx >= 0) state.favorites.splice(idx, 1);
        else state.favorites.push(sel.id);
        saveState();
        renderLibrary();
      });
      $("#lib-store-btn").addEventListener("click", () => openGame(sel.id));
      const uninst = $("#lib-uninstall-btn");
      if (uninst) uninst.addEventListener("click", () => {
        if (runningGameId === sel.id) stopRunningGame();
        state.installed = state.installed.filter(id => id !== sel.id);
        saveState();
        showToast(`Uninstalled ${sel.title} (simulated).`);
        renderLibrary();
      });
      $("#lib-primary-btn").addEventListener("click", () => {
        if (runningGameId === sel.id) {
          stopRunningGame();
          renderLibrary();
        } else if (!isInst) {
          state.installed.push(sel.id);
          saveState();
          showToast(`Installed ${sel.title} — ready to play!`, "success");
          renderLibrary();
        } else {
          runningGameId = sel.id;
          runningStartedAt = Date.now();
          state.lastPlayed[sel.id] = "Just now";
          saveState();
          showToast(`Launched ${sel.title} (simulated session). Click Stop anytime!`, "success");
          clearInterval(runningTicker);
          runningTicker = setInterval(() => {
            if (currentView === "library" && selectedLibGameId === runningGameId) {
              const secs = Math.floor((Date.now() - runningStartedAt) / 1000);
              const el = $("#lib-playtime-val");
              if (el) el.textContent = `${fmtHours(state.playtimeMins[sel.id] || 0)} (+${secs}s)`;
            }
          }, 1000);
          renderLibrary();
        }
      });
    }
  }

  function stopRunningGame() {
    if (!runningGameId) return;
    const elapsedMins = Math.max(1, Math.round((Date.now() - runningStartedAt) / 60000));
    state.playtimeMins[runningGameId] = (state.playtimeMins[runningGameId] || 0) + elapsedMins;
    state.lastPlayed[runningGameId] = "Today";
    clearInterval(runningTicker);
    const g = getGame(runningGameId);
    showToast(`Stopped ${g ? g.title : "game"} (+${elapsedMins} min logged).`);
    runningGameId = null;
    saveState();
  }

  // =========================================================================
  // Wishlist View
  // =========================================================================
  function renderWishlist() {
    const p = getProfile();
    let items = state.wishlist.map((id, idx) => ({ game: getGame(id), rank: idx + 1 })).filter(x => x.game);
    if (wishlistOnlySale) items = items.filter(x => x.game.discount > 0);

    if (wishlistSort === "discount") items.sort((a, b) => b.game.discount - a.game.discount);
    else if (wishlistSort === "price") items.sort((a, b) => finalUsd(a.game) - finalUsd(b.game));
    else if (wishlistSort === "rating") items.sort((a, b) => b.game.reviewScore - a.game.reviewScore);

    const wrap = $("#wishlist-container");
    wrap.innerHTML = `
      <div class="page-shell">
        <div class="page-header-row">
          <h1 class="page-title">${esc(p.name.toUpperCase())}'S WISHLIST (${state.wishlist.length})</h1>
          <button type="button" class="btn-steam-dark" data-wl-back>← Back to Store</button>
        </div>
        <div class="wishlist-toolbar">
          <label style="font-size:12px;color:#b8c7d4;">Sort by:
            <select id="wl-sort" style="margin-left:6px;background:#1a2d3e;border:1px solid #355068;color:#fff;padding:4px 8px;border-radius:2px;">
              <option value="rank" ${wishlistSort === "rank" ? "selected" : ""}>Your Rank</option>
              <option value="discount" ${wishlistSort === "discount" ? "selected" : ""}>Discount</option>
              <option value="price" ${wishlistSort === "price" ? "selected" : ""}>Price</option>
              <option value="rating" ${wishlistSort === "rating" ? "selected" : ""}>User Reviews</option>
            </select>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#c7d5e0;cursor:pointer;">
            <input type="checkbox" id="wl-only-sale" ${wishlistOnlySale ? "checked" : ""} /> On Sale Only
          </label>
        </div>
        ${items.length ? items.map(({ game: g, rank }) => `
          <div class="wishlist-row">
            <div class="wishlist-rank">
              <button type="button" class="rank-btn" data-wl-move="-1" data-wl-id="${esc(g.id)}" aria-label="Move up">▲</button>
              <span>${rank}</span>
              <button type="button" class="rank-btn" data-wl-move="1" data-wl-id="${esc(g.id)}" aria-label="Move down">▼</button>
            </div>
            <img src="${esc(g.image)}" alt="${esc(g.title)}" data-open-game="${esc(g.id)}" />
            <div>
              <h3 style="margin:0 0 4px;color:#fff;font-size:18px;cursor:pointer;" data-open-game="${esc(g.id)}">${esc(g.title)}</h3>
              <div style="font-size:12px;color:#9bb2c4;margin-bottom:6px;">
                Overall Reviews: <strong class="${g.reviewScore >= 80 ? "sentiment-pos" : ""}">${esc(g.reviewLabel)}</strong> • Release: ${esc(g.releaseDate)}
              </div>
              <div class="featured-subtags">${g.tags.slice(0, 4).map(t => `<span class="mini-tag">${esc(t)}</span>`).join("")}</div>
            </div>
            <div class="wishlist-actions">
              ${priceBlockHtml(g)}
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-steam-green" data-wl-buy="${esc(g.id)}">${state.owned.includes(g.id) ? "In Library" : g.isFree ? "Play Free" : "Add to Cart"}</button>
                <button type="button" class="btn-steam-dark" data-wl-rem="${esc(g.id)}">Remove</button>
              </div>
            </div>
          </div>
        `).join("") : `
          <div class="empty-state">
            <h3>${wishlistOnlySale ? "No wishlisted items are currently on sale" : "Your wishlist is empty"}</h3>
            <p>Save upcoming releases and favorites here to track discounts.</p>
            <button type="button" class="btn-steam-blue" data-wl-back>Explore the Store</button>
          </div>
        `}
      </div>
    `;

    $$("[data-wl-back]", wrap).forEach(b => b.addEventListener("click", () => switchView("store")));
    $("#wl-sort").addEventListener("change", e => { wishlistSort = e.target.value; renderWishlist(); });
    $("#wl-only-sale").addEventListener("change", e => { wishlistOnlySale = e.target.checked; renderWishlist(); });
    $$("[data-open-game]", wrap).forEach(el => el.addEventListener("click", () => openGame(el.dataset.openGame)));
    $$("[data-wl-buy]", wrap).forEach(b => b.addEventListener("click", () => addToCart(b.dataset.wlBuy)));
    $$("[data-wl-rem]", wrap).forEach(b => b.addEventListener("click", () => toggleWishlist(b.dataset.wlRem)));
    $$("[data-wl-move]", wrap).forEach(b => b.addEventListener("click", () => {
      const idx = state.wishlist.indexOf(b.dataset.wlId);
      const next = idx + Number(b.dataset.wlMove);
      if (idx >= 0 && next >= 0 && next < state.wishlist.length) {
        [state.wishlist[idx], state.wishlist[next]] = [state.wishlist[next], state.wishlist[idx]];
        wishlistSort = "rank";
        saveState();
        renderWishlist();
      }
    }));
  }

  // =========================================================================
  // Community, News, About & Support Views
  // =========================================================================
  function renderCommunity() {
    const allReviews = [
      ...state.customReviews.map(r => ({ ...r, game: getGame(r.gameId) })),
      ...DATA.games.flatMap(g => g.reviews.map(r => ({ ...r, game: g })))
    ].filter(x => x.game);

    const wrap = $("#community-container");
    wrap.innerHTML = `
      <div class="page-shell">
        <div class="page-header-row">
          <h1 class="page-title">COMMUNITY HUB</h1>
          <span style="font-size:12px;color:#9bb2c4;">Screenshots, artwork, and player reviews</span>
        </div>
        <div class="community-tabs">
          <button type="button" class="btn-steam-dark ${communityTab === "screenshots" ? "active" : ""}" data-ct="screenshots">Screenshots (${DATA.communityShots.length})</button>
          <button type="button" class="btn-steam-dark ${communityTab === "reviews" ? "active" : ""}" data-ct="reviews">Reviews (${allReviews.length})</button>
        </div>
        ${communityTab === "screenshots" ? `
          <div class="community-grid">
            ${DATA.communityShots.map(s => {
              const g = getGame(s.gameId);
              const liked = !!state.communityLikes[s.id];
              return `
                <article class="community-card">
                  <img src="${esc(s.image)}" alt="${esc(s.title)}" data-lightbox="${esc(s.id)}" />
                  <div class="community-card-body">
                    <strong style="color:#fff;">${esc(s.title)}</strong>
                    <span style="font-size:12px;color:#8f98a0;">${esc(g ? g.title : "")} • by ${esc(s.author)}</span>
                    <div class="community-card-foot">
                      <button type="button" class="vote-btn ${liked ? "active" : ""}" data-cs-like="${esc(s.id)}">👍 ${s.likes + (liked ? 1 : 0)}</button>
                      <button type="button" class="link-mini" data-open-game="${esc(s.gameId)}">Store Page →</button>
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="community-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));">
            ${allReviews.map(r => `
              <article class="community-card" style="padding:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;">
                  <strong style="color:#fff;cursor:pointer;" data-open-game="${esc(r.game.id)}">${esc(r.game.title)}</strong>
                  <span class="${r.recommended ? "sentiment-pos" : "sentiment-neg"}" style="font-size:12px;">${r.recommended ? "Recommended" : "Not Recommended"}</span>
                </div>
                <p style="margin:0 0 10px;font-size:13px;color:#cdd8e2;line-height:1.5;">“${esc(r.text)}”</p>
                <div style="font-size:11px;color:#8f98a0;">${esc(r.author)} • ${r.hours} hrs • ${esc(r.date)}</div>
              </article>
            `).join("")}
          </div>
        `}
      </div>
    `;

    $$("[data-ct]", wrap).forEach(b => b.addEventListener("click", () => { communityTab = b.dataset.ct; renderCommunity(); }));
    $$("[data-open-game]", wrap).forEach(b => b.addEventListener("click", () => openGame(b.dataset.openGame)));
    $$("[data-cs-like]", wrap).forEach(b => b.addEventListener("click", () => {
      state.communityLikes[b.dataset.csLike] = !state.communityLikes[b.dataset.csLike];
      saveState();
      renderCommunity();
    }));
    $$("[data-lightbox]", wrap).forEach(img => img.addEventListener("click", () => {
      const s = DATA.communityShots.find(x => x.id === img.dataset.lightbox);
      if (s) openModal(s.title, `<img src="${esc(s.image)}" alt="${esc(s.title)}" style="width:100%;border-radius:2px;margin-bottom:10px;" /><div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#9bb2c4;font-size:13px;">Captured by <strong style="color:#fff;">${esc(s.author)}</strong></span><button type="button" class="btn-steam-blue" id="lb-open-game">View Game</button></div>`, () => {
        $("#lb-open-game").addEventListener("click", () => { closeModal(); openGame(s.gameId); });
      });
    }));
  }

  function renderNews() {
    const wrap = $("#news-container");
    wrap.innerHTML = `
      <div class="page-shell">
        <div class="page-header-row">
          <h1 class="page-title">NEWS &amp; EVENTS</h1>
          <span style="font-size:12px;color:#9bb2c4;">Patch notes, seasonal sales, and developer dispatches</span>
        </div>
        <div class="news-grid">
          ${DATA.newsItems.map(n => `
            <article class="news-card" data-news-id="${esc(n.id)}">
              <img src="${esc(n.image)}" alt="${esc(n.title)}" />
              <div class="news-card-body">
                <span class="news-cat">${esc(n.category)} • ${esc(n.date)}</span>
                <h3 style="margin:0;color:#fff;font-size:18px;">${esc(n.title)}</h3>
                <p style="margin:0;color:#b7c9d8;font-size:13px;line-height:1.5;">${esc(n.excerpt)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
    $$("[data-news-id]", wrap).forEach(card => card.addEventListener("click", () => {
      const n = DATA.newsItems.find(x => x.id === card.dataset.newsId);
      if (!n) return;
      openModal(n.title, `
        <img src="${esc(n.image)}" alt="${esc(n.title)}" style="width:100%;max-height:300px;object-fit:cover;border-radius:2px;margin-bottom:12px;" />
        <div class="news-cat" style="margin-bottom:8px;">${esc(n.category)} • ${esc(n.date)}</div>
        <p style="color:#d4e0e9;line-height:1.65;margin:0 0 16px;">${esc(n.body)}</p>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn-steam-blue" id="news-open-game">Visit Store Page</button>
        </div>
      `, () => {
        $("#news-open-game").addEventListener("click", () => { closeModal(); openGame(n.gameId); });
      });
    }));
  }

  function renderAbout() {
    $("#about-container").innerHTML = `
      <div class="page-shell">
        <div class="about-hero">
          <div>
            <span class="season-pill">STATIC DEMO PLATFORM</span>
            <h1 style="margin:10px 0 12px;font-size:36px;color:#fff;">Steam — The Ultimate Destination for Playing &amp; Discovering Games</h1>
            <p style="color:#c7d5e0;font-size:15px;line-height:1.6;margin:0 0 20px;">
              This self-contained storefront recreates the classic desktop store flow—featured carousels, hover-preview catalogs, wishlist ranking, community reviews, cart checkout, and a live simulated Library—entirely with plain HTML5, CSS3, and ES6 JavaScript.
            </p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-steam-green" id="ab-install-btn">Install Steam Demo</button>
              <button type="button" class="btn-steam-dark" id="ab-store-btn">Browse Catalog</button>
            </div>
          </div>
          <div class="about-stats">
            <div class="stat-tile"><strong>${DATA.games.length}</strong><span>Original Flagship Titles</span></div>
            <div class="stat-tile"><strong>${state.owned.length}</strong><span>Games in Your Library</span></div>
            <div class="stat-tile"><strong>100%</strong><span>Offline &amp; Zero Dependencies</span></div>
            <div class="stat-tile"><strong>4</strong><span>Supported Currencies</span></div>
          </div>
        </div>
      </div>
    `;
    $("#ab-install-btn").addEventListener("click", openInstallModal);
    $("#ab-store-btn").addEventListener("click", () => switchView("store"));
  }

  function renderSupport() {
    let q = "";
    const draw = () => {
      const faqs = DATA.faqs.filter(f => !q || (f.q + " " + f.a).toLowerCase().includes(q.toLowerCase()));
      $("#faq-list").innerHTML = faqs.map((f, i) => `
        <div class="faq-item">
          <button type="button" class="faq-q" data-faq="${i}" aria-expanded="false">
            <span>${esc(f.q)}</span><span>+</span>
          </button>
          <div class="faq-a" hidden>${esc(f.a)}</div>
        </div>
      `).join("") || `<p style="color:#8f98a0;">No help topics match your search.</p>`;
      $$("[data-faq]", $("#faq-list")).forEach(btn => {
        btn.addEventListener("click", () => {
          const ans = btn.nextElementSibling;
          const open = ans.hidden;
          ans.hidden = !open;
          btn.setAttribute("aria-expanded", String(open));
          btn.lastElementChild.textContent = open ? "−" : "+";
        });
      });
    };
    $("#support-container").innerHTML = `
      <div class="page-shell">
        <h1 class="page-title" style="margin-bottom:8px;">Steam Support</h1>
        <p style="color:#9bb2c4;margin:0 0 18px;">Frequently asked questions about this offline static demo.</p>
        <input type="search" id="sup-search" class="support-search" placeholder="Search help topics (e.g. promo, offline, shortcuts)..." />
        <div id="faq-list"></div>
      </div>
    `;
    draw();
    $("#sup-search").addEventListener("input", e => { q = e.target.value; draw(); });
  }

  // =========================================================================
  // Shopping Cart Drawer & Simulated Checkout
  // =========================================================================
  function openCartDrawer() {
    renderCart();
    $("#cart-backdrop").hidden = false;
    $("#cart-drawer").hidden = false;
  }

  function closeCartDrawer() {
    $("#cart-backdrop").hidden = true;
    $("#cart-drawer").hidden = true;
  }

  function renderCart() {
    const body = $("#cart-body");
    const foot = $("#cart-footer");
    if (!state.cart.length) {
      body.innerHTML = `<div class="empty-state" style="padding:36px 16px;"><h3>Your cart is empty</h3><p>Add titles from the Store or your Wishlist.</p><button type="button" class="btn-steam-blue" id="cart-browse-btn">Browse Store</button></div>`;
      foot.innerHTML = "";
      $("#cart-browse-btn").addEventListener("click", () => { closeCartDrawer(); switchView("store"); });
      return;
    }

    let subtotal = 0;
    body.innerHTML = state.cart.map(item => {
      const g = getGame(item.gameId);
      if (!g) return "";
      const ed = g.editions[item.editionIdx] || g.editions[0];
      const price = finalUsd(g, item.editionIdx);
      subtotal += price;
      return `
        <div class="cart-item">
          <img src="${esc(g.image)}" alt="${esc(g.title)}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${esc(g.title)}</div>
            <div class="cart-item-sub">${esc(ed ? ed.name : "Standard")}</div>
            <div class="cart-item-actions">
              <strong style="color:#beee11;font-size:13px;">${fmtMoney(price)}</strong>
              <button type="button" class="link-mini" data-cart-rem="${esc(g.id)}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    const hasPromo = state.promoCode.toUpperCase() === "WINTER10";
    const promoDisc = hasPromo ? +(subtotal * 0.1).toFixed(2) : 0;
    const total = Math.max(0, +(subtotal - promoDisc).toFixed(2));
    const wallet = getWalletUsd();

    foot.innerHTML = `
      <div class="promo-row">
        <input type="text" id="cart-promo-input" value="${esc(state.promoCode)}" placeholder="Promo code (try WINTER10)" />
        <button type="button" class="btn-steam-dark" id="cart-promo-apply" style="padding:5px 10px;font-size:12px;">Apply</button>
      </div>
      <div class="cart-summary-line"><span>Subtotal</span><span>${fmtMoney(subtotal)}</span></div>
      ${hasPromo ? `<div class="cart-summary-line" style="color:#beee11;"><span>WINTER10 (-10%)</span><span>-${fmtMoney(promoDisc)}</span></div>` : ""}
      <div class="cart-summary-line total"><span>Estimated Total</span><span>${fmtMoney(total)}</span></div>
      <div style="font-size:11px;color:#8f98a0;">Wallet balance: <strong>${fmtMoney(wallet)}</strong> ${wallet < total ? "(insufficient — add demo funds)" : ""}</div>
      <button type="button" class="btn-steam-green" id="cart-checkout-btn" style="width:100%;">Complete Demo Purchase</button>
      <button type="button" class="btn-steam-dark" id="cart-clear-btn" style="width:100%;font-size:12px;">Remove All Items</button>
    `;

    $$("[data-cart-rem]", body).forEach(b => b.addEventListener("click", () => removeFromCart(b.dataset.cartRem)));
    $("#cart-promo-apply").addEventListener("click", () => {
      state.promoCode = $("#cart-promo-input").value.trim().toUpperCase();
      saveState();
      if (state.promoCode === "WINTER10") showToast("WINTER10 applied — extra 10% off!", "success");
      else if (state.promoCode) showToast("Unknown code. Try WINTER10.", "warn");
      renderCart();
    });
    $("#cart-clear-btn").addEventListener("click", () => {
      state.cart = [];
      saveState();
      syncHeader();
      renderCart();
    });
    $("#cart-checkout-btn").addEventListener("click", () => {
      const curWallet = getWalletUsd();
      if (curWallet < total) {
        showToast("Insufficient wallet funds. Opening demo wallet top-up.", "warn");
        closeCartDrawer();
        openWalletModal();
        return;
      }
      const boughtNames = [];
      const p = getProfile();
      state.wallets[p.id] = +(curWallet - total).toFixed(2);
      state.cart.forEach(item => {
        const g = getGame(item.gameId);
        if (g && !state.owned.includes(g.id)) {
          state.owned.unshift(g.id);
          state.playtimeMins[g.id] = 0;
          state.lastPlayed[g.id] = "Just purchased";
          state.wishlist = state.wishlist.filter(id => id !== g.id);
          boughtNames.push(g.title);
          selectedLibGameId = g.id;
        }
      });
      state.cart = [];
      state.promoCode = "";
      saveState();
      syncHeader();
      closeCartDrawer();
      openModal("Purchase Complete (Demo)", `
        <p style="color:#d4e0e9;margin-top:0;">Added to your Library and removed from your cart:</p>
        <ul style="color:#beee11;line-height:1.8;">${boughtNames.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
        <p style="font-size:12px;color:#8f98a0;">Remaining Wallet Balance: <strong>${fmtMoney(getWalletUsd())}</strong>. No real payment was processed.</p>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
          <button type="button" class="btn-steam-dark" id="chk-stay">Keep Browsing</button>
          <button type="button" class="btn-steam-green" id="chk-lib">Go to Library</button>
        </div>
      `, () => {
        $("#chk-stay").addEventListener("click", closeModal);
        $("#chk-lib").addEventListener("click", () => { closeModal(); switchView("library"); });
      });
    });
  }

  // =========================================================================
  // Modals (Generic, Wallet, Account Switch, Install, Discovery Queue)
  // =========================================================================
  function openModal(title, html, onMount) {
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = html;
    $("#modal-backdrop").hidden = false;
    if (onMount) onMount();
  }

  function closeModal() {
    $("#modal-backdrop").hidden = true;
  }

  function openWalletModal() {
    openModal("Steam Wallet & Demo Funds", `
      <p style="margin-top:0;color:#c7d5e0;">Current Wallet Balance: <strong style="color:#beee11;font-size:18px;">${fmtMoney(getWalletUsd())}</strong></p>
      <p style="font-size:12px;color:#8f98a0;margin-top:0;">This is a simulated wallet stored in your browser. Add funds below to test checkout flows.</p>
      <div class="wallet-grid">
        ${[10, 25, 50, 100].map(amt => `
          <div class="wallet-pack">
            <strong>+${fmtMoney(amt)}</strong>
            <button type="button" class="btn-steam-green" data-add-funds="${amt}">Add Funds</button>
          </div>
        `).join("")}
      </div>
    `, () => {
      $$("[data-add-funds]", $("#modal-body")).forEach(btn => {
        btn.addEventListener("click", () => {
          const amt = Number(btn.dataset.addFunds);
          const p = getProfile();
          state.wallets[p.id] = +(getWalletUsd() + amt).toFixed(2);
          saveState();
          syncHeader();
          showToast(`Added ${fmtMoney(amt)} to your demo wallet!`, "success");
          openWalletModal();
        });
      });
    });
  }

  function openSwitchProfileModal() {
    openModal("Switch Demo Account", `
      <p style="margin-top:0;color:#9bb2c4;font-size:13px;">Switch between local demo accounts to preview different wallet balances and headers.</p>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${DATA.profiles.map(p => `
          <button type="button" class="btn-steam-dark ${p.id === state.activeProfileId ? "active" : ""}" style="display:flex;align-items:center;gap:12px;text-align:left;padding:10px 14px;" data-pick-prof="${esc(p.id)}">
            <span class="avatar-chip" style="background:${p.avatarGrad}">${esc(p.initials)}</span>
            <div style="flex:1;">
              <div style="color:#fff;font-weight:700;">${esc(p.name)}</div>
              <div style="font-size:11px;color:#9bb2c4;">Level ${p.level} • Wallet: ${fmtMoney(state.wallets[p.id] ?? p.walletUsd)}</div>
            </div>
            ${p.id === state.activeProfileId ? `<span style="color:#beee11;font-size:12px;">Active</span>` : ""}
          </button>
        `).join("")}
      </div>
    `, () => {
      $$("[data-pick-prof]", $("#modal-body")).forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeProfileId = btn.dataset.pickProf;
          saveState();
          syncHeader();
          closeModal();
          showToast(`Signed in as ${getProfile().name}.`, "success");
          if (currentView === "wishlist") renderWishlist();
        });
      });
    });
  }

  function openInstallModal() {
    openModal("Install Steam (Static Demo Notice)", `
      <p style="color:#d4e0e9;line-height:1.6;margin-top:0;">
        This is a self-contained static web demo running entirely in your browser — no installer download is required.
      </p>
      <p style="color:#9bb2c4;font-size:13px;line-height:1.6;">
        You can browse games, manage your Wishlist, add promo code <code>WINTER10</code> in the cart, check out with demo wallet funds, and launch simulated game sessions directly inside the <strong>Library</strong> tab.
      </p>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn-steam-green" id="inst-go-lib">Open My Library</button>
      </div>
    `, () => {
      $("#inst-go-lib").addEventListener("click", () => { closeModal(); switchView("library"); });
    });
  }

  function openDiscoveryQueue() {
    dqQueue = DATA.games.filter(g => !state.owned.includes(g.id) && !state.ignored.includes(g.id));
    if (!dqQueue.length) dqQueue = [...DATA.games];
    dqIndex = 0;
    renderDiscoveryQueueStep();
  }

  function renderDiscoveryQueueStep() {
    const g = dqQueue[dqIndex];
    if (!g) return closeModal();
    const wished = state.wishlist.includes(g.id);
    openModal(`Discovery Queue (${dqIndex + 1} of ${dqQueue.length})`, `
      <div class="dq-card">
        <img src="${esc(g.image)}" alt="${esc(g.title)}" />
        <div style="display:flex;flex-direction:column;gap:8px;">
          <h3 style="margin:0;color:#fff;font-size:21px;">${esc(g.title)}</h3>
          <div style="font-size:12px;" class="${g.reviewScore >= 80 ? "sentiment-pos" : ""}">${esc(g.reviewLabel)} ${g.reviewCount ? `(${g.reviewCount.toLocaleString()})` : ""}</div>
          <p style="margin:0;font-size:13px;color:#c7d5e0;line-height:1.5;">${esc(g.shortDesc)}</p>
          <div class="featured-subtags">${g.tags.slice(0, 4).map(t => `<span class="mini-tag">${esc(t)}</span>`).join("")}</div>
          <div style="margin-top:auto;">${priceBlockHtml(g, { lg: true })}</div>
        </div>
      </div>
      <div class="dq-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-steam-dark ${wished ? "active" : ""}" id="dq-wish">${wished ? "✓ Wishlisted" : "+ Wishlist"}</button>
          <button type="button" class="btn-steam-green" id="dq-buy">Add to Cart</button>
          <button type="button" class="btn-steam-dark" id="dq-open">View Store Page</button>
        </div>
        <button type="button" class="btn-steam-blue" id="dq-next">${dqIndex + 1 < dqQueue.length ? "Next in Queue →" : "Finish Queue"}</button>
      </div>
    `, () => {
      $("#dq-wish").addEventListener("click", () => { toggleWishlist(g.id); renderDiscoveryQueueStep(); });
      $("#dq-buy").addEventListener("click", () => { closeModal(); addToCart(g.id); });
      $("#dq-open").addEventListener("click", () => { closeModal(); openGame(g.id); });
      $("#dq-next").addEventListener("click", () => {
        if (dqIndex + 1 < dqQueue.length) { dqIndex++; renderDiscoveryQueueStep(); }
        else { closeModal(); showToast("Discovery Queue completed!", "success"); }
      });
    });
  }

  // =========================================================================
  // Live Instant Search Autocomplete
  // =========================================================================
  function updateSearch(query) {
    const dd = $("#search-autocomplete");
    const q = query.trim().toLowerCase();
    searchFocusIdx = -1;
    if (!q) {
      dd.hidden = true;
      dd.innerHTML = "";
      return;
    }
    const hits = DATA.games.filter(g =>
      g.title.toLowerCase().includes(q) ||
      g.genres.some(x => x.toLowerCase().includes(q)) ||
      g.tags.some(x => x.toLowerCase().includes(q)) ||
      g.developer.toLowerCase().includes(q) ||
      g.shortDesc.toLowerCase().includes(q)
    );
    dd.hidden = false;
    if (!hits.length) {
      dd.innerHTML = `<div class="search-empty">No games matching “${esc(query)}”.</div>`;
      return;
    }
    dd.innerHTML = hits.slice(0, 6).map(g => `
      <button type="button" class="search-hit" data-hit-id="${esc(g.id)}">
        <img src="${esc(g.image)}" alt="" />
        <div class="search-hit-info">
          <div class="search-hit-title">${esc(g.title)}</div>
          <div class="search-hit-meta">${esc(g.genres.slice(0, 2).join(", "))} • ${g.isFree ? "Free to Play" : fmtMoney(finalUsd(g))}</div>
        </div>
      </button>
    `).join("");
    $$("[data-hit-id]", dd).forEach(btn => {
      btn.addEventListener("click", () => {
        dd.hidden = true;
        $("#store-search-input").value = "";
        openGame(btn.dataset.hitId);
      });
    });
  }

  // =========================================================================
  // Global Event Binding
  // =========================================================================
  function bindEvents() {
    // Delegated nav links
    document.addEventListener("click", e => {
      const navEl = e.target.closest("[data-nav]");
      if (navEl) {
        e.preventDefault();
        $("#account-popover").hidden = true;
        switchView(navEl.dataset.nav);
        return;
      }
      const tabEl = e.target.closest("[data-filter-tab]");
      if (tabEl) {
        e.preventDefault();
        jumpToCatalog({ tab: tabEl.dataset.filterTab });
        return;
      }
      const genreEl = e.target.closest("[data-genre]");
      if (genreEl && !genreEl.closest("#sidebar-genres")) {
        e.preventDefault();
        jumpToCatalog({ genre: genreEl.dataset.genre });
        return;
      }
      const actEl = e.target.closest("[data-action]");
      if (actEl && actEl.dataset.action === "discovery-queue") {
        openDiscoveryQueue();
        return;
      }

      // Close header popovers on outside click
      if (!e.target.closest(".notif-wrap")) $("#notif-popover").hidden = true;
      if (!e.target.closest(".account-wrap")) $("#account-popover").hidden = true;
      if (!e.target.closest(".store-search-wrap")) $("#search-autocomplete").hidden = true;
    });

    $("#mobile-menu-btn").addEventListener("click", () => {
      const open = $("#global-nav").classList.toggle("open");
      $("#mobile-menu-btn").setAttribute("aria-expanded", String(open));
    });

    $("#notif-btn").addEventListener("click", () => {
      const pop = $("#notif-popover");
      pop.hidden = !pop.hidden;
      $("#account-popover").hidden = true;
      $("#notif-btn").setAttribute("aria-expanded", String(!pop.hidden));
    });

    $("#mark-notifs-read").addEventListener("click", () => {
      state.notifications.forEach(n => n.read = true);
      saveState();
      syncHeader();
    });

    $("#account-btn").addEventListener("click", () => {
      const pop = $("#account-popover");
      pop.hidden = !pop.hidden;
      $("#notif-popover").hidden = true;
      $("#account-btn").setAttribute("aria-expanded", String(!pop.hidden));
    });

    $("#currency-select").addEventListener("change", e => {
      state.currency = e.target.value;
      saveState();
      syncHeader();
      if (currentView === "store") renderStore();
      else if (currentView === "game" && currentGameId) renderGameDetail(currentGameId, { keepScroll: true });
      else if (currentView === "wishlist") renderWishlist();
      if (!$("#cart-drawer").hidden) renderCart();
    });

    $("#open-wallet-btn").addEventListener("click", () => { $("#account-popover").hidden = true; openWalletModal(); });
    $("#sidebar-wallet-btn").addEventListener("click", openWalletModal);
    $("#switch-profile-btn").addEventListener("click", () => { $("#account-popover").hidden = true; openSwitchProfileModal(); });
    $("#install-steam-btn").addEventListener("click", openInstallModal);

    $("#open-cart-btn").addEventListener("click", openCartDrawer);
    $("#close-cart-btn").addEventListener("click", closeCartDrawer);
    $("#cart-backdrop").addEventListener("click", closeCartDrawer);

    $("#modal-close-btn").addEventListener("click", closeModal);
    $("#modal-backdrop").addEventListener("click", e => { if (e.target === e.currentTarget) closeModal(); });

    // Seasonal Banner
    $("#browse-sale-btn").addEventListener("click", () => jumpToCatalog({ tab: "specials" }));
    $("#close-season-banner").addEventListener("click", () => {
      state.bannerDismissed = true;
      saveState();
      $("#seasonal-banner").hidden = true;
    });

    // Carousels
    $("#featured-prev").addEventListener("click", () => { featuredIdx--; featuredThumbIdx = 0; renderFeatured(); startFeaturedAuto(); });
    $("#featured-next").addEventListener("click", () => { featuredIdx++; featuredThumbIdx = 0; renderFeatured(); startFeaturedAuto(); });
    $("#featured-carousel").addEventListener("mouseenter", () => clearInterval(featuredTimer));
    $("#featured-carousel").addEventListener("mouseleave", startFeaturedAuto);
    $("#specials-prev").addEventListener("click", () => { specialsPage--; renderSpecials(); });
    $("#specials-next").addEventListener("click", () => { specialsPage++; renderSpecials(); });

    // Catalog tabs, sort, clear filter
    $$(".catalog-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        activeCatalogTab = tab.dataset.tab;
        activeGenreFilter = null;
        renderCatalog();
        renderSidebarGenres();
      });
    });
    $("#catalog-sort-select").addEventListener("change", e => { catalogSort = e.target.value; renderCatalog(); });
    $("#clear-filter-btn").addEventListener("click", () => { activeGenreFilter = null; renderCatalog(); renderSidebarGenres(); });

    // Instant Search
    const searchInput = $("#store-search-input");
    searchInput.addEventListener("input", e => updateSearch(e.target.value));
    searchInput.addEventListener("focus", () => { if (searchInput.value.trim()) updateSearch(searchInput.value); });
    searchInput.addEventListener("keydown", e => {
      const hits = $$(".search-hit", $("#search-autocomplete"));
      if (e.key === "ArrowDown" && hits.length) {
        e.preventDefault();
        searchFocusIdx = (searchFocusIdx + 1) % hits.length;
        hits.forEach((h, i) => h.classList.toggle("active", i === searchFocusIdx));
      } else if (e.key === "ArrowUp" && hits.length) {
        e.preventDefault();
        searchFocusIdx = (searchFocusIdx - 1 + hits.length) % hits.length;
        hits.forEach((h, i) => h.classList.toggle("active", i === searchFocusIdx));
      } else if (e.key === "Enter" && hits.length) {
        e.preventDefault();
        const pick = hits[Math.max(0, searchFocusIdx)];
        if (pick) pick.click();
      }
    });
    $("#store-search-btn").addEventListener("click", () => {
      const first = $(".search-hit", $("#search-autocomplete"));
      if (first) first.click();
      else searchInput.focus();
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", e => {
      const inField = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
      if (e.key === "/" && !inField) {
        e.preventDefault();
        if (currentView === "library") switchView("store");
        searchInput.focus();
      } else if (e.key === "Escape") {
        closeModal();
        closeCartDrawer();
        $("#notif-popover").hidden = true;
        $("#account-popover").hidden = true;
        $("#search-autocomplete").hidden = true;
      } else if (currentView === "store" && !inField && $("#modal-backdrop").hidden) {
        if (e.key === "ArrowRight") { featuredIdx++; featuredThumbIdx = 0; renderFeatured(); startFeaturedAuto(); }
        else if (e.key === "ArrowLeft") { featuredIdx--; featuredThumbIdx = 0; renderFeatured(); startFeaturedAuto(); }
      }
    });

    window.addEventListener("hashchange", applyHashRoute);

    // Live seasonal countdown tick
    setInterval(() => {
      const el = $("#season-countdown");
      if (el) el.textContent = "Ends in " + fmtCountdown(countdownEnd - Date.now());
    }, 1000);
  }

  // Boot
  bindEvents();
  syncHeader();
  applyHashRoute();
})();
