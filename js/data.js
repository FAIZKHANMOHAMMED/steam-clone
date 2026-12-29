/* ==========================================================================
   Steam Static Storefront Demo — Original Placeholder Catalog & Data
   ========================================================================== */

window.STEAM_DATA = {
  currencies: {
    USD: { symbol: "$", rate: 1, decimals: 2, underPrice: "$15", underLimitUsd: 15 },
    EUR: { symbol: "€", rate: 0.92, decimals: 2, underPrice: "€15", underLimitUsd: 16.31 },
    GBP: { symbol: "£", rate: 0.79, decimals: 2, underPrice: "£12", underLimitUsd: 15.2 },
    INR: { symbol: "₹", rate: 84, decimals: 0, underPrice: "₹1,300", underLimitUsd: 15.5 }
  },

  profiles: [
    { id: "kestrel", name: "Kestrel_V", initials: "KV", level: 24, walletUsd: 64.5, avatarGrad: "linear-gradient(135deg,#54b2e6,#244a75)" },
    { id: "sable", name: "SableEcho", initials: "SE", level: 41, walletUsd: 118.0, avatarGrad: "linear-gradient(135deg,#7c5ce6,#2c235c)" },
    { id: "rook", name: "RookForge", initials: "RF", level: 12, walletUsd: 29.75, avatarGrad: "linear-gradient(135deg,#e69a54,#693a1f)" }
  ],

  genres: [
    "Action", "RPG", "Strategy", "Indie", "Simulation",
    "Horror", "Sci-Fi", "Co-op", "Racing", "Adventure",
    "Roguelike", "Stealth", "Mystery"
  ],

  categoryTiles: [
    { label: "ACTION", filterGenre: "Action", image: "assets/ashen-crown.jpg", grad: "linear-gradient(180deg, rgba(168,38,38,0.28) 0%, rgba(120,18,18,0.92) 100%)" },
    { label: "SCI-FI", filterGenre: "Sci-Fi", image: "assets/iron-horizon.jpg", grad: "linear-gradient(180deg, rgba(14,120,168,0.28) 0%, rgba(8,64,104,0.92) 100%)" },
    { label: "CO-OP", filterGenre: "Co-op", image: "assets/subzero-protocol.jpg", grad: "linear-gradient(180deg, rgba(20,148,136,0.28) 0%, rgba(10,82,78,0.92) 100%)" },
    { label: "INDIE", filterGenre: "Indie", image: "assets/verdant-keep.jpg", grad: "linear-gradient(180deg, rgba(106,154,32,0.28) 0%, rgba(56,92,16,0.92) 100%)" },
    { label: "RACING", filterGenre: "Racing", image: "assets/neon-drift-99.jpg", grad: "linear-gradient(180deg, rgba(190,46,138,0.28) 0%, rgba(102,16,88,0.92) 100%)" },
    { label: "ROGUELIKE", filterGenre: "Roguelike", image: "assets/clockwork-abyss.jpg", grad: "linear-gradient(180deg, rgba(168,112,24,0.28) 0%, rgba(92,52,12,0.92) 100%)" },
    { label: "STRATEGY", filterGenre: "Strategy", image: "assets/starward-foundry.jpg", grad: "linear-gradient(180deg, rgba(46,96,192,0.28) 0%, rgba(18,46,112,0.92) 100%)" },
    { label: "HORROR", filterGenre: "Horror", image: "assets/hollow-lighthouse.jpg", grad: "linear-gradient(180deg, rgba(32,78,72,0.3) 0%, rgba(14,32,36,0.94) 100%)" }
  ],

  games: [
    {
      id: "iron-horizon",
      title: "Iron Horizon: Zero Vector",
      tagline: "Top Seller",
      shortDesc: "Command a custom lance of weathered bipedal mechs across flooded industrial canyons in a reactive tactical RPG with destructible terrain and branching squad loyalty.",
      longDesc: "Earth's basin cities run on dying geothermal spines, and your salvage battalion holds the last corridor north. Iron Horizon: Zero Vector blends turn-based squad precision with real-time artillery acoustics, thermal management, and fully modular mech frames. Strip enemy chassis for salvage right on the ridge, re-weld cockpit armor between storms, and decide which syndicate keeps the valley lit.",
      features: [
        "140+ swappable arms, reactors, thrusters, and targeting optics with visible weathering",
        "Dynamic rain, mud, and canyon fog that directly alter weapon ballistics and sensor lock",
        "45-hour branching campaign with 6 distinct squad endings and New Game+ Ironman mode",
        "Full controller support, Steam Cloud saves, and native Linux/Deck 60 FPS tuning"
      ],
      image: "assets/iron-horizon.jpg",
      priceUsd: 49.99,
      discount: 35,
      isFree: false,
      isUpcoming: false,
      featured: true,
      dealLabel: "FEATURED DEAL",
      dealHours: 38,
      releaseDate: "Oct 14, 2026",
      releaseSort: 20261014,
      developer: "Cinderline Interactive",
      publisher: "Northspan Games",
      os: ["win", "linux"],
      deckStatus: "Verified",
      genres: ["RPG", "Strategy", "Sci-Fi", "Action"],
      tags: ["Mech Combat", "Tactical RPG", "Sci-Fi", "Story Rich", "Deck Verified", "Controller", "Singleplayer"],
      reviewScore: 96,
      reviewCount: 18420,
      reviewLabel: "Overwhelmingly Positive",
      recentScore: 95,
      recentLabel: "Overwhelmingly Positive",
      tabs: ["trending", "top", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" },
        { name: "Command Edition", addUsd: 15, note: "Includes soundtrack + 2 frame decals" }
      ],
      languages: ["English", "French", "German", "Spanish", "Japanese", "Korean"],
      specs: {
        min: { os: "Windows 10 64-bit / SteamOS 3", cpu: "Ryzen 5 3600 / Core i5-9600K", ram: "12 GB RAM", gpu: "GTX 1660 Super / RX 5600 XT", storage: "42 GB SSD" },
        rec: { os: "Windows 11 64-bit / SteamOS 3", cpu: "Ryzen 7 5800X / Core i7-12700K", ram: "16 GB RAM", gpu: "RTX 3070 / RX 6800", storage: "42 GB NVMe SSD" }
      },
      achievements: [
        { icon: "🛡️", title: "Ridge Hold", desc: "Win a canyon defense without losing a limb", unlocked: true },
        { icon: "⚡", title: "Cold Reactor", desc: "Overheat zero times across 3 consecutive sorties", unlocked: true },
        { icon: "🔧", title: "Field Welder", desc: "Build a custom mech from salvaged boss parts", unlocked: false },
        { icon: "🏆", title: "Zero Vector", desc: "Finish the campaign on Ironman difficulty", unlocked: false }
      ],
      reviews: [
        { id: "r-ih-1", author: "BastionPilot", hours: 112.4, recommended: true, date: "Dec 18, 2026", helpful: 412, text: "The weight of these mechs is unreal. Every autocannon round echoes off the canyon walls, and stripping an enemy's plasma arm mid-ambush never stops feeling brilliant." },
        { id: "r-ih-2", author: "DeltaCartographer", hours: 48.2, recommended: true, date: "Dec 10, 2026", helpful: 189, text: "Runs locked at 60 FPS on handheld out of the box. Best tactical writing I've played in years — your wingmen actually remember if you left a depot unguarded." },
        { id: "r-ih-3", author: "HeatSink99", hours: 19.0, recommended: false, date: "Nov 29, 2026", helpful: 54, text: "Incredible combat loop, though Act 2 difficulty spikes hard unless you invest in cooling vents early. Still recommending to friends once patched." }
      ]
    },
    {
      id: "ashen-crown",
      title: "Ashen Crown",
      tagline: "Now Available",
      shortDesc: "Ascend the shattered obsidian spires of a dying eclipse realm in a deliberate, atmospheric dark fantasy action RPG forged around parry rhythm and relic builds.",
      longDesc: "Beneath a permanently eclipsed sun, six oath-bound sovereigns guard the cracked fragments of the Ashen Crown. Venture seamlessly from fog-choked coastal cliffs to collapsing gothic vaults, mastering weight-driven melee combat, ember sorceries, and seamless 2-player cooperative invasions. Every shortcut opens another layer of forgotten lore.",
      features: [
        "Interconnected dark fantasy world with zero loading screens between regions",
        "Precision stamina combat with 80+ hand-tuned weapons and relic infusions",
        "Optional drop-in co-op summoning and asynchronous player world echoes",
        "Original orchestral choir score dynamically tied to eclipse phases"
      ],
      image: "assets/ashen-crown.jpg",
      priceUsd: 59.99,
      discount: 25,
      isFree: false,
      isUpcoming: false,
      featured: true,
      dealLabel: "WEEKEND DEAL",
      dealHours: 51,
      releaseDate: "Sep 05, 2026",
      releaseSort: 20260905,
      developer: "Hollowbell Studio",
      publisher: "Vesper Works",
      os: ["win"],
      deckStatus: "Playable",
      genres: ["Action", "RPG", "Adventure", "Co-op"],
      tags: ["Souls-like", "Dark Fantasy", "Action RPG", "Atmospheric", "Controller", "Co-op", "Singleplayer"],
      reviewScore: 91,
      reviewCount: 31205,
      reviewLabel: "Very Positive",
      recentScore: 93,
      recentLabel: "Very Positive",
      tabs: ["trending", "top", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" },
        { name: "Eclipse Deluxe", addUsd: 20, note: "Digital artbook + OST + Expansion Pass" }
      ],
      languages: ["English", "French", "Italian", "German", "Spanish", "Japanese", "Portuguese"],
      specs: {
        min: { os: "Windows 10 64-bit", cpu: "Core i5-10400 / Ryzen 5 3600", ram: "16 GB RAM", gpu: "RTX 2060 / RX 6600", storage: "68 GB SSD" },
        rec: { os: "Windows 11 64-bit", cpu: "Core i7-12700 / Ryzen 7 5800X3D", ram: "16 GB RAM", gpu: "RTX 3080 / RX 7800 XT", storage: "68 GB NVMe SSD" }
      },
      achievements: [
        { icon: "🔥", title: "First Ash", desc: "Kindle the cliffside cathedral hearth", unlocked: true },
        { icon: "👑", title: "Shattered Oath", desc: "Defeat the Bellwarden sovereign", unlocked: false },
        { icon: "⚔️", title: "Mirror Edge", desc: "Parry five attacks in a single duel", unlocked: true },
        { icon: "🌑", title: "Eclipse Bearer", desc: "Claim all six shards of the crown", unlocked: false }
      ],
      reviews: [
        { id: "r-ac-1", author: "SunlessKnight", hours: 84.7, recommended: true, date: "Dec 22, 2026", helpful: 618, text: "Walking onto that cliffside and seeing the obsidian cathedral framed against the eclipse is an instant all-timer gaming moment. Combat feels crisp and fair." },
        { id: "r-ac-2", author: "MarrowSmith", hours: 52.1, recommended: true, date: "Dec 14, 2026", helpful: 203, text: "Build variety is stellar. My ember-faith spear run plays completely differently from a heavy iron greatsword." }
      ]
    },
    {
      id: "neon-drift-99",
      title: "Neon Drift '99",
      tagline: "Daily Deal",
      shortDesc: "Carve rain-slicked elevated expressways at midnight in a high-velocity arcade street racer fueled by slipstream chaining, tuning decks, and coastal synthwave.",
      longDesc: "It's 1999 on the Bayfront Expressway, the rain hasn't stopped since midnight, and every overpass belongs to the drift crews. Neon Drift '99 nails the pure tactile joy of late-90s arcade racers with crisp physics, 28 customizable retro-angular coupes, split-screen local play, and a pulse-pounding original radio dial.",
      features: [
        "14 interconnected nocturnal highway circuits with wet reflection ray-tracing",
        "Deep visual customization: pop-up kits, louver vents, liveries, and neon underglow",
        "Online ghost leaderboards, crew lobbies, and 2-player local split-screen",
        "Custom synthwave radio with 36 original tracks and reactive engine mix"
      ],
      image: "assets/neon-drift-99.jpg",
      priceUsd: 29.99,
      discount: 50,
      isFree: false,
      isUpcoming: false,
      featured: true,
      dealLabel: "DAILY DEAL",
      dealHours: 16,
      releaseDate: "Jul 19, 2026",
      releaseSort: 20260719,
      developer: "Cassette Turbo",
      publisher: "Prism Drive",
      os: ["win", "mac", "linux"],
      deckStatus: "Verified",
      genres: ["Racing", "Action", "Indie", "Co-op"],
      tags: ["Arcade Racer", "Synthwave", "Drifting", "Multiplayer", "Deck Verified", "Controller", "Great Soundtrack"],
      reviewScore: 95,
      reviewCount: 9410,
      reviewLabel: "Overwhelmingly Positive",
      recentScore: 96,
      recentLabel: "Overwhelmingly Positive",
      tabs: ["top", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" },
        { name: "Midnight Cassette Bundle", addUsd: 8, note: "Full 36-track FLAC OST + 3 liveries" }
      ],
      languages: ["English", "Japanese", "Spanish", "French", "German"],
      specs: {
        min: { os: "Windows 10 / macOS 13 / Linux", cpu: "Core i3-9100 / Ryzen 3 3200G", ram: "8 GB RAM", gpu: "GTX 1050 Ti / Apple M1", storage: "11 GB SSD" },
        rec: { os: "Windows 11 / macOS 14 / Linux", cpu: "Core i5-11400 / Ryzen 5 5600", ram: "16 GB RAM", gpu: "RTX 2060 / Apple M2 Pro", storage: "11 GB SSD" }
      },
      achievements: [
        { icon: "🏎️", title: "Sideways Forever", desc: "Hold a clean drift for 1,200 meters", unlocked: true },
        { icon: "🌃", title: "Expressway Phantom", desc: "Beat Bayfront Loop under 1:48", unlocked: false }
      ],
      reviews: [
        { id: "r-nd-1", author: "PopUpHeadlights", hours: 37.8, recommended: true, date: "Dec 26, 2026", helpful: 277, text: "Pure dopamine. The handling hits that exact sweet spot between accessible arcade fun and rewarding counter-steer mastery. Soundtrack lives rent-free in my head." }
      ]
    },
    {
      id: "verdant-keep",
      title: "Verdant Keep",
      tagline: "Overwhelmingly Positive",
      shortDesc: "Shape sunlit terraced hills into a thriving medieval river valley filled with windmills, golden grain fields, lantern bridges, and gentle seasonal festivals.",
      longDesc: "No timers, no raiders, no stress — just soft stone paths, turning oak sails, and a living diorama that grows alongside you. Verdant Keep pairs tactile grid-free village sculpting with light cozy resource chains so every bakery, orchard, and timber arch snaps naturally onto the mountainside.",
      features: [
        "Grid-free terrain terracing with dynamic rivers, waterfalls, and stone arches",
        "120+ handcrafted cottages, windmills, vineyards, and lantern bridges",
        "Cozy seasonal calendar with harvest fairs, drifting pollen, and snowmelt",
        "Photo mode with tilt-shift lens, sun angle dial, and postcard export"
      ],
      image: "assets/verdant-keep.jpg",
      priceUsd: 24.99,
      discount: 20,
      isFree: false,
      isUpcoming: false,
      featured: true,
      dealLabel: "INDIE SPOTLIGHT",
      dealHours: 64,
      releaseDate: "May 22, 2026",
      releaseSort: 20260522,
      developer: "Clover & Mortar",
      publisher: "Meadowpress",
      os: ["win", "mac", "linux"],
      deckStatus: "Verified",
      genres: ["Simulation", "Indie", "Strategy"],
      tags: ["Cozy", "City Builder", "Relaxing", "Isometric", "Deck Verified", "Singleplayer"],
      reviewScore: 97,
      reviewCount: 14890,
      reviewLabel: "Overwhelmingly Positive",
      recentScore: 98,
      recentLabel: "Overwhelmingly Positive",
      tabs: ["trending", "top", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" }
      ],
      languages: ["English", "French", "German", "Spanish", "Japanese", "Chinese"],
      specs: {
        min: { os: "Windows 10 / macOS 12 / Linux", cpu: "Dual-core 2.6 GHz", ram: "8 GB RAM", gpu: "GTX 950 / Intel Iris Xe", storage: "4 GB" },
        rec: { os: "Windows 11 / macOS 14 / Linux", cpu: "Quad-core 3.4 GHz", ram: "16 GB RAM", gpu: "GTX 1650 / Apple M1", storage: "4 GB SSD" }
      },
      achievements: [
        { icon: "🌾", title: "Golden Harvest", desc: "Connect five windmills to one bakery", unlocked: true },
        { icon: "🌉", title: "Lantern Mason", desc: "Span the turquoise river with three bridges", unlocked: true },
        { icon: "🏡", title: "Hilltop Sanctuary", desc: "Welcome 250 happy villagers", unlocked: true },
        { icon: "📸", title: "Painter's Eye", desc: "Capture a postcard during autumn dusk", unlocked: false }
      ],
      reviews: [
        { id: "r-vk-1", author: "TerracottaTea", hours: 63.5, recommended: true, date: "Dec 21, 2026", helpful: 521, text: "I sat down to place one bridge and looked up three hours later with an entire valley glowing under paper lanterns. Truly restorative game design." }
      ]
    },
    {
      id: "subzero-protocol",
      title: "Subzero Protocol",
      tagline: "Weekend Deal",
      shortDesc: "Endure polar night blizzards with up to 4 players as you restore power to a buried arctic outpost while something moves beneath the sea ice.",
      longDesc: "Communication cut out forty-eight hours ago. Armed with flare guns, thermal drills, and shrinking battery packs, your expedition must link generator relays beneath the shimmering green aurora before frostbite — or the signal beneath Sector 4 — claims the team.",
      features: [
        "1–4 player online co-op with proximity radio static affected by blizzard walls",
        "Real-time body heat, headlamp battery, and snowdrift shelter mechanics",
        "Procedurally shifted ice tunnels and randomized outage logs every run",
        "Dynamic soundscape tuned around howling wind and creaking hull steel"
      ],
      image: "assets/subzero-protocol.jpg",
      priceUsd: 34.99,
      discount: 40,
      isFree: false,
      isUpcoming: false,
      featured: true,
      dealLabel: "WEEKEND DEAL",
      dealHours: 47,
      releaseDate: "Nov 02, 2026",
      releaseSort: 20261102,
      developer: "Boreal Six",
      publisher: "Northspan Games",
      os: ["win", "linux"],
      deckStatus: "Playable",
      genres: ["Horror", "Co-op", "Action", "Adventure"],
      tags: ["Survival Horror", "Co-op", "Arctic", "Multiplayer", "Atmospheric", "Online Co-op"],
      reviewScore: 88,
      reviewCount: 7215,
      reviewLabel: "Very Positive",
      recentScore: 90,
      recentLabel: "Very Positive",
      tabs: ["trending", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" },
        { name: "Expedition 4-Pack", addUsd: 45, note: "1 copy + 3 friend gift keys (demo)" }
      ],
      languages: ["English", "Russian", "German", "French", "Spanish"],
      specs: {
        min: { os: "Windows 10 64-bit", cpu: "Core i5-8400 / Ryzen 5 2600", ram: "12 GB RAM", gpu: "GTX 1650 Super / RX 580", storage: "22 GB SSD" },
        rec: { os: "Windows 11 64-bit", cpu: "Core i7-10700 / Ryzen 7 3700X", ram: "16 GB RAM", gpu: "RTX 3060 / RX 6700 XT", storage: "22 GB NVMe SSD" }
      },
      achievements: [
        { icon: "🔦", title: "Through the Whiteout", desc: "Reach Outpost B with zero downed teammates", unlocked: false },
        { icon: "🔥", title: "Last Flare", desc: "Signal rescue in the final 10 seconds", unlocked: false }
      ],
      reviews: [
        { id: "r-sp-1", author: "FlareRunner", hours: 28.4, recommended: true, date: "Dec 19, 2026", helpful: 164, text: "The proximity voice filtering out into pure wind static when your friend gets separated in the storm is terrifying and unforgettable." }
      ]
    },
    {
      id: "clockwork-abyss",
      title: "Clockwork Abyss",
      tagline: "60% Off Winter Sale",
      shortDesc: "Descend a cavernous subterranean clocktower as an agile brass automaton in a crisp, kinetic steampunk metroidvania roguelike.",
      longDesc: "Every midnight chime rewinds the giant bronze cogs beneath the foundry city, reshuffling catwalks, steam vents, and crystal vaults. Hookshot between spinning escapements, slot jewel runes into your lantern, and uncover who stopped the Great Pendulum.",
      features: [
        "Tight 120 FPS platforming with grapple lantern, gear dash, and wall parry",
        "90+ clockwork relics that visibly change your automaton's silhouette",
        "Hand-animated painterly caverns lit by warm amber sparks and violet fissures",
        "Daily seeded tower runs with global speedrun splits"
      ],
      image: "assets/clockwork-abyss.jpg",
      priceUsd: 19.99,
      discount: 60,
      isFree: false,
      isUpcoming: false,
      featured: false,
      dealLabel: "MIDWEEK MADNESS",
      dealHours: 29,
      releaseDate: "Mar 11, 2026",
      releaseSort: 20260311,
      developer: "Brass & Moth",
      publisher: "Brass & Moth",
      os: ["win", "mac", "linux"],
      deckStatus: "Verified",
      genres: ["Roguelike", "Indie", "Action", "Adventure"],
      tags: ["Metroidvania", "Steampunk", "Roguelike", "Difficult", "Deck Verified", "Controller", "Singleplayer"],
      reviewScore: 94,
      reviewCount: 6830,
      reviewLabel: "Very Positive",
      recentScore: 95,
      recentLabel: "Overwhelmingly Positive",
      tabs: ["specials", "top"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" }
      ],
      languages: ["English", "French", "Spanish", "German", "Japanese", "Chinese"],
      specs: {
        min: { os: "Windows 10 / macOS 12 / Linux", cpu: "Dual-core 2.2 GHz", ram: "4 GB RAM", gpu: "GTX 750 / Intel UHD 630", storage: "3 GB" },
        rec: { os: "Windows 11 / macOS 14 / Linux", cpu: "Quad-core 3.0 GHz", ram: "8 GB RAM", gpu: "GTX 1050 / Apple M1", storage: "3 GB SSD" }
      },
      achievements: [
        { icon: "⚙️", title: "Mainspring Broken", desc: "Defeat the Escapement Warden", unlocked: true },
        { icon: "💎", title: "Violet Resonance", desc: "Equip four crystal runes simultaneously", unlocked: true },
        { icon: "⏱️", title: "Before the Chime", desc: "Clear Floor 3 in under 12 minutes", unlocked: false },
        { icon: "🗝️", title: "Clockmaker", desc: "Unlock the true pendulum ending", unlocked: false }
      ],
      reviews: [
        { id: "r-ca-1", author: "GearHooker", hours: 41.2, recommended: true, date: "Dec 15, 2026", helpful: 312, text: "Unreal value at 60% off. Movement feels buttery like the all-time greats, and the warm brass-against-violet lighting looks jaw-dropping on OLED." }
      ]
    },
    {
      id: "starward-foundry",
      title: "Starward Foundry",
      tagline: "Top Seller",
      shortDesc: "Architect sprawling orbital factories tethered to asteroid belts, orchestrating freighter swarms and thermal radiators above living exoplanets.",
      longDesc: "Scale from a lone solar collector dock into a gleaming equatorial ring shipyard. Route zero-gravity cargo tethers, balance coolant loops on the sunward side, and export colony modules down orbital elevators — all seamlessly zoomable from a single weld-arm to the whole planet.",
      features: [
        "Continuous seamless zoom from rivet-level drones to planetary ring scale",
        "True orbital mechanics: shadows, eclipses, and micro-asteroid deflections",
        "Blueprint sharing hub with one-click community factory stamps",
        "Relaxed Sandbox mode or demanding Logistics Contracts"
      ],
      image: "assets/starward-foundry.jpg",
      priceUsd: 39.99,
      discount: 15,
      isFree: false,
      isUpcoming: false,
      featured: false,
      dealLabel: "LAUNCH DISCOUNT",
      dealHours: 90,
      releaseDate: "Nov 28, 2026",
      releaseSort: 20261128,
      developer: "Apogee Works",
      publisher: "Orbital Foundry",
      os: ["win", "mac", "linux"],
      deckStatus: "Playable",
      genres: ["Strategy", "Simulation", "Sci-Fi", "Indie"],
      tags: ["Automation", "Base Building", "Space", "Sci-Fi", "Singleplayer", "Sandbox"],
      reviewScore: 93,
      reviewCount: 11240,
      reviewLabel: "Very Positive",
      recentScore: 94,
      recentLabel: "Very Positive",
      tabs: ["trending", "top"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" }
      ],
      languages: ["English", "German", "French", "Chinese", "Japanese"],
      specs: {
        min: { os: "Windows 10 / macOS 13 / Linux", cpu: "Core i5-9400 / Ryzen 5 3600", ram: "16 GB RAM", gpu: "GTX 1660 / Apple M1", storage: "14 GB SSD" },
        rec: { os: "Windows 11 / macOS 14 / Linux", cpu: "Core i7-13700 / Ryzen 7 7800X3D", ram: "32 GB RAM", gpu: "RTX 3070 / RX 7700 XT", storage: "14 GB NVMe SSD" }
      },
      achievements: [
        { icon: "🛰️", title: "First Tether", desc: "Anchor your refinery to an asteroid node", unlocked: false },
        { icon: "🌍", title: "Skyhook Complete", desc: "Deliver 10,000 tons to the exoplanet", unlocked: false }
      ],
      reviews: [
        { id: "r-sf-1", author: "BeltEngineer", hours: 95.3, recommended: true, date: "Dec 24, 2026", helpful: 445, text: "Watching hundreds of amber freighter drones arc cleanly through my station ring while the planet rotates underneath is hypnotic." }
      ]
    },
    {
      id: "hollow-lighthouse",
      title: "Hollow Lighthouse",
      tagline: "New & Trending",
      shortDesc: "Maintain a failing coastal beacon across seven storm-lashed nights while decoding radio echoes drifting from the dark tide below.",
      longDesc: "Your boat broke loose with the gale, the fuel gauge ticks downward, and the emerald beam keeps catching shapes that weren't there a turn ago. Hollow Lighthouse is a slow-burn psychological horror story told through tactile switchboards, oil lamps, and maritime audio logs.",
      features: [
        "Fully tactile analog lighthouse desk: trim wicks, turn gears, tune shortwave bands",
        "No cheap jumpscares — pure escalating maritime dread and unreliable memory",
        "Four endings shaped by which distress signals you answer before dawn",
        "Binaural ocean storm audio designed for headphones"
      ],
      image: "assets/hollow-lighthouse.jpg",
      priceUsd: 17.99,
      discount: 30,
      isFree: false,
      isUpcoming: false,
      featured: false,
      dealLabel: "CREEPY CLASSIC",
      dealHours: 33,
      releaseDate: "Oct 30, 2026",
      releaseSort: 20261030,
      developer: "Saltglass Collective",
      publisher: "Saltglass Collective",
      os: ["win", "linux"],
      deckStatus: "Verified",
      genres: ["Horror", "Mystery", "Indie", "Adventure"],
      tags: ["Psychological Horror", "Atmospheric", "Mystery", "Story Rich", "Deck Verified", "Singleplayer"],
      reviewScore: 89,
      reviewCount: 4120,
      reviewLabel: "Very Positive",
      recentScore: 91,
      recentLabel: "Very Positive",
      tabs: ["trending", "specials"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" }
      ],
      languages: ["English", "French", "Spanish", "German"],
      specs: {
        min: { os: "Windows 10 / Linux", cpu: "Core i3-8100 / Ryzen 3 2200G", ram: "8 GB RAM", gpu: "GTX 1050 Ti", storage: "6 GB" },
        rec: { os: "Windows 11 / Linux", cpu: "Core i5-10600 / Ryzen 5 3600", ram: "16 GB RAM", gpu: "RTX 2060", storage: "6 GB SSD" }
      },
      achievements: [
        { icon: "🌊", title: "Night Three", desc: "Keep the lens lit during the squall", unlocked: false }
      ],
      reviews: [
        { id: "r-hl-1", author: "BeaconKeeper", hours: 7.4, recommended: true, date: "Dec 12, 2026", helpful: 128, text: "Short, sharp, and dripping with atmosphere. The sound of rain slapping against warped glass while tuning the radio freaked me out more than any monster." }
      ]
    },
    {
      id: "glass-blade",
      title: "Glass Blade: Shogunate",
      tagline: "Popular Upcoming",
      shortDesc: "Slip across rain-wet pagoda roofs at crimson twilight in a stylish Edo stealth-action epic where steel shatters into memory.",
      longDesc: "Disgraced retainer Kenjiro wields a forged crystalline blade that snaps cleanly on a fatal blow — forcing every rooftop duel to become a silent puzzle of timing, distraction lanterns, and lethal economy. Coming Spring 2027.",
      features: [
        "Unique fragile-katana combat where every draw alters your approach",
        "Vertical Edo districts built around bamboo roofs, paper walls, and rain cover",
        "Three playstyles: Ghost Stealth, Duelist Parry, or Trickster Alchemist",
        "Authentic shakuhachi & taiko dynamic score"
      ],
      image: "assets/glass-blade.jpg",
      priceUsd: 49.99,
      discount: 0,
      isFree: false,
      isUpcoming: true,
      featured: false,
      dealLabel: "PRE-PURCHASE",
      dealHours: 0,
      releaseDate: "Apr 16, 2027",
      releaseSort: 20270416,
      developer: "Kiri Forge",
      publisher: "Vesper Works",
      os: ["win", "linux"],
      deckStatus: "Verified",
      genres: ["Action", "Stealth", "Adventure"],
      tags: ["Stealth", "Samurai", "Action", "Atmospheric", "Controller", "Singleplayer"],
      reviewScore: 0,
      reviewCount: 0,
      reviewLabel: "Pre-Purchase Open",
      recentScore: 0,
      recentLabel: "Wishlisted by 184k+",
      tabs: ["upcoming"],
      editions: [
        { name: "Standard Pre-Purchase", addUsd: 0, note: "Includes crimson scabbard cosmetic" },
        { name: "Shogunate Edition", addUsd: 15, note: "Early soundtrack + digital artbook" }
      ],
      languages: ["English", "Japanese", "French", "German", "Spanish", "Korean"],
      specs: {
        min: { os: "Windows 10 64-bit", cpu: "Core i5-10400 / Ryzen 5 3600", ram: "16 GB RAM", gpu: "RTX 2060 / RX 6600", storage: "48 GB SSD" },
        rec: { os: "Windows 11 64-bit", cpu: "Core i7-12700 / Ryzen 7 5800X", ram: "16 GB RAM", gpu: "RTX 4070 / RX 7800 XT", storage: "48 GB NVMe SSD" }
      },
      achievements: [],
      reviews: []
    },
    {
      id: "skybridge-relay",
      title: "Skybridge Relay",
      tagline: "Free to Play",
      shortDesc: "Soar between sunlit floating sky-islands in a fast, zero-pay-to-win aerial 4v4 squad shooter built around grapple relays and cloud-bank verticality.",
      longDesc: "Jetpack over colossal white suspension bridges, link relay beacons to push your airship forward, and outmaneuver rival squads above an endless sea of cumulus clouds. Every hero and weapon module is unlocked through play — cosmetics only in the shop.",
      features: [
        "Fluid jetpack momentum, wing-slides, and bridge cable ziplines",
        "10 distinct sky-island arenas across dawn, squall, and golden-hour rotations",
        "4v4 Relay Push, Airship Escort, and Custom Scrim lobbies",
        "Cross-platform progression with strict cosmetics-only monetization"
      ],
      image: "assets/skybridge-relay.jpg",
      priceUsd: 0,
      discount: 0,
      isFree: true,
      isUpcoming: false,
      featured: false,
      dealLabel: "FREE TO PLAY",
      dealHours: 0,
      releaseDate: "Jun 04, 2026",
      releaseSort: 20260604,
      developer: "Stratos Lab",
      publisher: "Stratos Lab",
      os: ["win", "linux"],
      deckStatus: "Playable",
      genres: ["Action", "Co-op", "Sci-Fi"],
      tags: ["Free to Play", "Hero Shooter", "Multiplayer", "Fast-Paced", "Co-op", "Competitive"],
      reviewScore: 79,
      reviewCount: 24610,
      reviewLabel: "Mostly Positive",
      recentScore: 84,
      recentLabel: "Very Positive",
      tabs: ["free", "top"],
      editions: [
        { name: "Free Base Game", addUsd: 0, note: "Play instantly for free" }
      ],
      languages: ["English", "Spanish", "French", "German", "Portuguese", "Japanese", "Korean"],
      specs: {
        min: { os: "Windows 10 64-bit / Linux", cpu: "Core i5-8400 / Ryzen 5 2600", ram: "8 GB RAM", gpu: "GTX 1060 / RX 570", storage: "24 GB SSD" },
        rec: { os: "Windows 11 64-bit", cpu: "Core i5-12400 / Ryzen 5 5600", ram: "16 GB RAM", gpu: "RTX 3060 / RX 6600 XT", storage: "24 GB SSD" }
      },
      achievements: [
        { icon: "☁️", title: "Cloudbreak", desc: "Capture 3 relay nodes without landing", unlocked: true },
        { icon: "🚀", title: "Span Runner", desc: "Finish a match with top speed rating", unlocked: false }
      ],
      reviews: [
        { id: "r-sr-1", author: "CumulusAce", hours: 142.0, recommended: true, date: "Dec 20, 2026", helpful: 98, text: "Season 3 balance patch completely saved the grapple cooldowns. Nothing beats launching off the west bridge straight through a cloud bank." },
        { id: "r-sr-2", author: "LowAltPilot", hours: 16.5, recommended: false, date: "Dec 04, 2026", helpful: 42, text: "Super fun movement and bright visual clarity, though matchmaking queue spikes late at night in some regions." }
      ]
    },
    {
      id: "velvet-nocturne",
      title: "Velvet Nocturne",
      tagline: "Under $10 Gem",
      shortDesc: "Piece together a vanished monorail musician's final night in a rain-drenched cyber-noir detective mystery driven by deduction boards and voice-acted interrogations.",
      longDesc: "Midnight diner windows glow gold against cyan neon mist as the Elevated Line grinds past Case 14. Velvet Nocturne hands you a notebook, an analog tape splicer, and a city full of polite liars — no hand-holding objective arrows, just sharp observation and jazz.",
      features: [
        "Fully voiced 18-character cast across 4 sprawling neo-deco night districts",
        "Tactile corkboard deduction system where you link contradictions directly",
        "Audio tape restoration mini-tool to isolate background clues",
        "Branching final accusation with real consequences regardless of accuracy"
      ],
      image: "assets/velvet-nocturne.jpg",
      priceUsd: 14.99,
      discount: 45,
      isFree: false,
      isUpcoming: false,
      featured: false,
      dealLabel: "CRITICS PICK",
      dealHours: 58,
      releaseDate: "Aug 08, 2026",
      releaseSort: 20260808,
      developer: "Rainline Press",
      publisher: "Rainline Press",
      os: ["win", "mac", "linux"],
      deckStatus: "Verified",
      genres: ["Mystery", "Adventure", "Indie"],
      tags: ["Detective", "Noir", "Story Rich", "Cyberpunk", "Deck Verified", "Singleplayer", "Choices Matter"],
      reviewScore: 96,
      reviewCount: 8190,
      reviewLabel: "Overwhelmingly Positive",
      recentScore: 97,
      recentLabel: "Overwhelmingly Positive",
      tabs: ["specials", "trending"],
      editions: [
        { name: "Standard Edition", addUsd: 0, note: "Base game" }
      ],
      languages: ["English", "French", "Spanish", "German", "Japanese"],
      specs: {
        min: { os: "Windows 10 / macOS 12 / Linux", cpu: "Dual-core 2.2 GHz", ram: "4 GB RAM", gpu: "Integrated Graphics", storage: "4 GB" },
        rec: { os: "Windows 11 / macOS 14 / Linux", cpu: "Quad-core 2.8 GHz", ram: "8 GB RAM", gpu: "GTX 960 / Apple M1", storage: "4 GB SSD" }
      },
      achievements: [
        { icon: "🎙️", title: "Splice & Solve", desc: "Uncover the hidden melody on Tape 04", unlocked: false }
      ],
      reviews: [
        { id: "r-vn-1", author: "JazzAlibi", hours: 14.6, recommended: true, date: "Dec 23, 2026", helpful: 391, text: "The best detective writing I've encountered in years. Figuring out the monorail transfer contradiction on my own made me feel like a genius." }
      ]
    }
  ],

  communityShots: [
    { id: "cs-1", gameId: "iron-horizon", title: "Storm over Basin Seven", author: "SteelLance", likes: 482, image: "assets/iron-horizon.jpg" },
    { id: "cs-2", gameId: "ashen-crown", title: "Before the Bellwarden", author: "SunlessKnight", likes: 913, image: "assets/ashen-crown.jpg" },
    { id: "cs-3", gameId: "verdant-keep", title: "Golden Hour Windmills", author: "TerracottaTea", likes: 764, image: "assets/verdant-keep.jpg" },
    { id: "cs-4", gameId: "neon-drift-99", title: "Expressway Hairpin Drift", author: "PopUpHeadlights", likes: 628, image: "assets/neon-drift-99.jpg" },
    { id: "cs-5", gameId: "clockwork-abyss", title: "The Great Pendulum Vault", author: "GearHooker", likes: 389, image: "assets/clockwork-abyss.jpg" },
    { id: "cs-6", gameId: "subzero-protocol", title: "Aurora over Sector 4", author: "FlareRunner", likes: 541, image: "assets/subzero-protocol.jpg" }
  ],

  newsItems: [
    {
      id: "news-1",
      gameId: "iron-horizon",
      category: "MAJOR UPDATE",
      date: "Dec 26, 2026",
      title: "Iron Horizon v1.3 — 'Monsoon Ridge' Biome & New Heavy Chassis",
      image: "assets/iron-horizon.jpg",
      excerpt: "Two new rain-swept canyon skirmish maps, thermal vent re-balancing, and the community-voted Bastion-IV support frame arrive free for all owners.",
      body: "Today's Monsoon Ridge update introduces dynamic flash-flood sightlines, two new high-elevation defense sorties, and improved gamepad radial bindings for handheld players. Thermal vent cooling has also been tuned in Act 2 based on community feedback, smoothing the mid-campaign difficulty curve while keeping Ironman ruthless."
    },
    {
      id: "news-2",
      gameId: "verdant-keep",
      category: "SEASONAL EVENT",
      date: "Dec 20, 2026",
      title: "Verdant Keep Winter Lantern Festival Pack — Free Cosmetic Update",
      image: "assets/verdant-keep.jpg",
      excerpt: "Add frosted pines, glowing ice-skating ponds, cedar tea stalls, and soft snowfall sliders to any existing valley save.",
      body: "Celebrate the solstice inside your terraced kingdom. The Winter Lantern Festival update adds 18 seasonal buildings, three new cozy acoustic flute tracks, and a dedicated snowfall intensity slider right in Photo Mode so you can frame postcard shots all year round."
    },
    {
      id: "news-3",
      gameId: "starward-foundry",
      category: "DEV DISPATCH",
      date: "Dec 15, 2026",
      title: "Inside the Ring: How We Simulated 50,000 Orbital Freighter Drones",
      image: "assets/starward-foundry.jpg",
      excerpt: "Our engineering team breaks down the spatial hashing and GPU instancing pipeline powering late-game exoplanet shipyards.",
      body: "Megafactories shouldn't stutter when your copper belt doubles overnight. In this deep dive we share how moving drone spline scheduling onto batched compute buffers unlocked smooth 60 FPS planetary rings even on modest laptops and handhelds."
    },
    {
      id: "news-4",
      gameId: "glass-blade",
      category: "ANNOUNCEMENT",
      date: "Dec 09, 2026",
      title: "Glass Blade: Shogunate Playable Rooftop Demo Arriving February",
      image: "assets/glass-blade.jpg",
      excerpt: "Wishlist now to be notified when the 40-minute Crimson Pagoda slice opens during our upcoming festival preview.",
      body: "Players will get hands-on access to the entire West Courtyard infiltration contract, testing all three fragile-katana stances, rain-masked footsteps, and paper-wall takedowns ahead of the full April 16, 2027 launch."
    }
  ],

  faqs: [
    { q: "Is this a real storefront or payment page?", a: "No. This is a self-contained static HTML5, CSS3, and vanilla JavaScript storefront demonstration. All transactions, wallet top-ups, and library installs are simulated locally inside your browser using localStorage." },
    { q: "What promo codes work in the shopping cart?", a: "Try entering WINTER10 in the shopping cart drawer for an extra 10% simulated seasonal discount on paid games." },
    { q: "Where are my wishlist, cart, reviews, and playtime saved?", a: "Everything persists in your browser's localStorage under the active demo profile, including wishlist ordering, posted reviews, wallet balance, selected currency, and simulated Library playtime." },
    { q: "Can I use keyboard shortcuts?", a: "Yes! Press / anywhere outside an input field to focus the store search bar, Esc to close modals, drawers, or autocomplete dropdowns, and Left/Right arrow keys when inside the Featured carousel." },
    { q: "Does this website work completely offline?", a: "Yes. It uses zero external frameworks, fonts, CDNs, or remote API calls. Open index.html directly in any modern browser or serve the folder via a local static HTTP server." }
  ],

  initialNotifications: [
    { id: "n-1", text: "Winter Sale is live — 9 titles on the catalog are discounted up to 60%.", time: "2 hours ago", read: false, nav: "store" },
    { id: "n-2", text: "Iron Horizon: Zero Vector updated to v1.3 'Monsoon Ridge'.", time: "1 day ago", read: false, gameId: "iron-horizon" },
    { id: "n-3", text: "Use promo code WINTER10 at checkout for an extra 10% off.", time: "2 days ago", read: true, nav: "store" }
  ]
};
