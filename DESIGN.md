# Design System - 5aumit.github.io (`design-2`)

## Visual Direction

- Minimal, personal dark editorial site with subtle retro-computing and psychedelic rock accents.
- Dark-only surface (`#111113`), dark logo tiles (`#17171B`), warm bone typography (`#F2F0EB`), burnt rust accent (`#C85A32`), and warm ochre hover (`#D49A4A`).
- Typography: Inter for display and body text; JetBrains Mono for dates, stacks, metadata, and ASCII graphics.
- Background: Full-viewport cursor-reactive Analog Phaser ASCII interference field (`assets/js/phaser.js`) with muted analog prism harmonics (`#C85A32`, `#D49A4A`, `#9B6B9E`, `#6DA38E`), click pulse ripples, `prefers-reduced-motion` support, and a footer pause toggle.

## Information Architecture

- **Homepage (`/`):** Full 16:9 first fold with portrait (`images/saumit.jpg`), personal intro linking DeepTek.ai, Spotify, and Apple Music, and quick links (`GitHub`, `LinkedIn`, `Scholar`, `Spotify`, `Apple Music`). Below the fold: compact Work Experience, Education (with NC State and MAHE logos), Projects (ordered: Trust Issues, Cache Policy Design, SetScout, Pruning CXR Models, Floki), Publications, and Music teaser.
- **Experience (`/experience/`, redirecting `/work/`):** Full role history with company logos on dark `#17171B` tiles, FDA K231001 and Torsha.ai links, and Education.
- **Music (`/music/`):** Original releases (Spotify, Apple Music), Chords & Co. presidency with logo and Where's the DNA soundtrack link, and listening genres.
- **Project & Publication Detail Pages (`/portfolio/<slug>/`, `/publication/<slug>/`):** Concise overview, figures, top-right action buttons beside the title, and `← Back to Home` navigation.
- **Redirects & Plumbing:** `/resume/` and `/cv/` redirect to `/files/Resume.pdf`; `/about/` redirects to `/`; `/publications/` lists publications in the same dark layout; favicons and OpenGraph metadata included.
