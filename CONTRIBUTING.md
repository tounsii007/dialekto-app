# Beitragen zu Dialekto

Dialekto ist datengetrieben und bewusst klein gehalten. Die häufigsten Beiträge sind:

1. **Neue Dialekte / Ausdrücke** in `src/data/dialekte/`
2. **Neue Kategorien** in `src/data/kategorien.ts`
3. **UI-Verbesserungen** in `src/components/` und `src/pages/`

## Erste Schritte

```bash
git clone https://github.com/tounsii007/dialekto-app.git
cd dialekto-app
npm install
npm run dev          # Vite Dev Server auf http://localhost:5173
```

## Branch-Naming

- `feat/<kurz>` — neue Features / Dialekte
- `fix/<kurz>` — Bug-Fixes
- `data/<dialekt>` — Daten-Ergänzungen
- `refactor/<kurz>` — Refactoring
- `docs/<kurz>` — nur Doku
- `chore/<kurz>` — Tooling, Deps

## Commit-Messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <kurze Zusammenfassung>
```

Beispiele:

- `feat(data): add Eifeler Platt dialect`
- `fix(quiz): handle empty expression set`
- `data(bayerisch): add 20 essen expressions`
- `feat(ui): add streak heatmap weekly view`

## Neuen Dialekt hinzufügen

1. **Datei anlegen**: `src/data/dialekte/<dialekt>.ts`

   ```ts
   import type { Dialekt } from '../types';

   const fraenkisch: Dialekt = {
     id: 'fraenkisch',
     name: 'Fränkisch',
     region: 'Franken',
     bundesland: 'Bayern',
     flag: '🍺',
     farbe: '#8b5cf6',
     gradient: ['#8b5cf6', '#a78bfa'],
     beschreibung: 'Fränkisch …',
     ausdruecke: [
       {
         id: 'fr-001',
         ausdruck: 'Bassd scho',
         hochdeutsch: 'Passt schon',
         bedeutung: 'Universale Zustimmung',
         beispiel: 'Bassd scho, gell?',
         beispiel_hd: 'Passt schon, oder?',
         kategorie: 'redensart',
         schwierigkeit: 1,
       },
       // …
     ],
   };

   export default fraenkisch;
   ```

2. **Im `index.ts` registrieren**:

   ```ts
   import fraenkisch from './fraenkisch';
   export const DIALEKTE = [, /* … */ fraenkisch];
   ```

3. App neu starten — neuer Dialekt erscheint automatisch in allen Views.

### Datenqualität

- **Eindeutige IDs**: `<dialekt-prefix>-<nr>`, zero-padded auf 3 Stellen
- **Kategorie muss existieren** in `src/data/kategorien.ts`
- **Beispiele paarweise**: wenn `beispiel`, dann auch `beispiel_hd`
- **Schwierigkeit**: 1 (einfach), 2 (mittel), 3 (schwer) — gleichmäßig verteilen
- **Mindestens 30 Ausdrücke** über mindestens 5 Kategorien pro neuem Dialekt

## Code-Standards

- **TypeScript strict** — keine `any`-Typen ohne Begründung
- **Tailwind utility-first** — keine inline styles außer für dynamische Werte
- **framer-motion** für Animationen — keine CSS-Keyframes für komplexe Bewegungen
- **Zustand** für globalen State — kein React Context für gespeicherte Daten
- **lucide-react** für Icons — keine SVG-Inline-Pasta

## Pull-Request-Checkliste

- [ ] `npm run build` läuft ohne TypeScript-Fehler
- [ ] Manuell getestet im Browser
- [ ] Dark- UND Light-Mode geprüft
- [ ] Mobile-Viewport (DevTools) geprüft
- [ ] `CHANGELOG.md` unter `## [Unreleased]` aktualisiert
- [ ] Bei neuen Dialekten: mindestens 30 Ausdrücke, gemischte Kategorien
- [ ] Bei Daten-Änderungen: existierende IDs nicht recycled (würde Lernfortschritt brechen)

## Sicherheit

Sicherheitsprobleme bitte nicht öffentlich melden — siehe [SECURITY.md](SECURITY.md).

## Lizenz

Beiträge werden unter der Projekt-Lizenz veröffentlicht.
