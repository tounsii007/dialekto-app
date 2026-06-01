# Dialekto

> **Lerne deutsche Dialekte spielerisch.** Eine schnelle, schöne, **offline-fähige PWA** mit 12 Dialekten, Quiz, Karteikarten, Streak-System und Achievements — gebaut mit React 19, Vite 7 und Tailwind v4.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## Features

- 🗣️ **12 Dialekte** — Bayerisch, Berlinisch, Fränkisch, Hessisch, Kölsch, Pfälzisch, Plattdeutsch, Ruhrgebiet, Sächsisch, Schwäbisch, Schwiizerdütsch, Wienerisch
- 📚 **12 Kategorien** — Begrüßung, Alltag, Essen, Menschen, Gefühle, Natur, Redensarten, Schimpfwörter, Zahlen, Orte, Arbeit, Feiern
- 🎓 **Lernmodus** — Karteikarten mit Hochdeutsch ↔ Dialekt
- 🎯 **Quiz-Modus** — Multiple-Choice mit Confetti bei korrekten Antworten
- 🔍 **Discover** — Filtern nach Region, Bundesland, Schwierigkeit
- ❤️ **Favoriten** — speichere Lieblings-Ausdrücke
- 🔥 **Streak-System** — tägliches Lernen wird mit Heatmap belohnt
- 🏆 **Achievements** — Meilensteine schalten Badges frei
- ⌘K **Command Palette** — Tastatur-Navigation überall (cmd/ctrl+K)
- 🌗 **Dark/Light Theme** — automatisch oder manuell
- 📱 **Mobile-first** — funktioniert nativ auf Touch-Geräten via BottomNav
- ✨ **Framer-Motion-Animationen** — smooth Page-Transitions
- 📲 **Offline-PWA** — installierbar und voll funktionsfähig ohne Internet (Service Worker, Workbox-Precaching)
- 🔊 **Audio-Aussprache** — Ausdrücke vorlesen lassen (Web Speech API)
- 🌐 **Zweisprachig (DE/EN)** — Oberfläche per Klick umschaltbar

## Tech-Stack

| Bereich         | Technologie                             |
| --------------- | --------------------------------------- |
| UI Framework    | React 19 + React Router DOM 7           |
| Build Tool      | Vite 7                                  |
| Sprache         | TypeScript 5.6                          |
| Styling         | Tailwind CSS v4 (beta)                  |
| Animation       | framer-motion 12                        |
| PWA             | vite-plugin-pwa (Workbox)               |
| Tests           | Vitest + Testing Library (~76 %)        |
| State           | Zustand 5 (mit localStorage-Persistenz) |
| Icons           | lucide-react                            |
| Command Palette | cmdk                                    |
| Confetti        | canvas-confetti                         |
| Fonts           | Inter, Instrument Serif, JetBrains Mono |

## Projektstruktur

```
src/
├── main.tsx                   # React-Mount + Router
├── App.tsx                    # Routes, Theme, Streaks, Shortcuts
├── index.css                  # Tailwind + Global Styles
├── components/                # Wiederverwendbare Widgets
│   ├── Header, BottomNav, Background, CommandPalette
│   ├── DialektCard, ExpressionCard, Achievements, StreakHeatmap
│   └── ui/                    # Buttons, Cards, Toaster, …
├── pages/
│   ├── home/                  # Startseite
│   ├── Discover.tsx           # Dialekt-Browser
│   ├── DialektDetail.tsx      # Einzel-Dialekt-Ansicht
│   ├── dialekt-detail/        # Sub-Tabs (Ausdrücke, Quiz, Info)
│   ├── learn/                 # Karteikarten-Lernmodus
│   ├── quiz/                  # Multiple-Choice-Quiz
│   └── Favorites.tsx          # Gespeicherte Ausdrücke
├── data/
│   ├── types.ts               # Domain-Typen (Dialekt, Ausdruck, Kategorie)
│   ├── kategorien.ts          # 12 Kategorien mit Icons
│   └── dialekte/              # 12 Dialekt-Datasets als TS-Module
├── hooks/                     # useTheme, useStreak, …
├── lib/                       # Helper-Funktionen
└── store/
    └── useStore.ts            # Zustand-Store: Favoriten, Streaks, Achievements
```

## Setup

### Voraussetzungen

- Node.js 20+
- npm oder pnpm

### Starten

```bash
git clone https://github.com/tounsii007/dialekto-app.git
cd dialekto-app
npm install
npm run dev          # Vite Dev Server auf http://localhost:5173
```

### Build

```bash
npm run build        # TypeScript-Check + Vite-Production-Build → dist/
npm run preview      # Lokales Preview des Builds
```

## Tastatur-Shortcuts

| Shortcut                                    | Aktion                     |
| ------------------------------------------- | -------------------------- |
| <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> | Command Palette öffnen     |
| <kbd>/</kbd>                                | Suche/Discover fokussieren |
| <kbd>Esc</kbd>                              | Palette/Modal schließen    |

## Daten erweitern

Einen neuen Dialekt hinzufügen:

1. Datei in `src/data/dialekte/<dialekt>.ts` anlegen, dem `Dialekt`-Typ entsprechend
2. Ausdrücke als `Ausdruck[]` mit Kategorie und Schwierigkeit (1-3)
3. Im `index.ts` registrieren

Beispiel-Eintrag:

```ts
{
  id: 'bay-1',
  ausdruck: 'Servus',
  hochdeutsch: 'Hallo / Tschüss',
  bedeutung: 'Universeller Gruß im südbayerischen Raum',
  beispiel: 'Servus beinand!',
  beispiel_hd: 'Hallo zusammen!',
  kategorie: 'begruessung',
  schwierigkeit: 1,
}
```

## Verwandtes Projekt

- **[dialekt-lernen](https://github.com/tounsii007/dialekt-lernen)** — eine schlankere Vanilla-JS-Variante derselben Idee

## Roadmap

- [x] **Offline-PWA mit Service Worker** ✅
- [x] **Audio-Aussprache via Web Speech API** ✅
- [x] **Zweisprachige Oberfläche (DE/EN)** ✅
- [ ] Mehrspieler-Quiz (WebSocket)
- [ ] Export der Lern-Statistiken als CSV
- [ ] Weitere Dialekte: Mecklenburgisch, Eifeler Platt, Schweizer Sub-Dialekte

## Lizenz

© 2026 Ridha Abderrahmen. Alle Rechte vorbehalten.
