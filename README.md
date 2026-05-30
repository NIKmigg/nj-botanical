# NJ Botanical

Dieses Repository enthält das Frontend und Backend der Anwendung in einem gemeinsamen Monorepo.

## Projektstruktur

```
apps/
  web/        → Vue 3 Frontend (Vite, Pinia, vee-validate, GSAP)
  api/        → Express API (TypeScript, Mongoose)

packages/
  shared/     → Gemeinsame Types & Zod-Schemas
```

---

## Tech Stack

### Frontend (`apps/web`)

- Vue 3
- Vite
- Pinia
- vee-validate + Zod
- Tailwind + DaisyUI

### Backend (`apps/api`)

- Express
- TypeScript
- Mongoose
- JWT Auth
- Nodemailer

### Shared (`packages/shared`)

- Zod Schemas
- DTOs / Types
- gemeinsame Contracts zwischen Frontend & Backend

---

## Voraussetzungen

- Node.js ≥ 20
- pnpm (empfohlen)

Installation pnpm:

```
corepack enable
corepack prepare pnpm@latest --activate
```

oder:

```
npm install -g pnpm
```

---

## Installation

Im Root-Verzeichnis:

```
pnpm install
```

---

## Development starten

### Alles starten

```
pnpm dev
```

Startet:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

---

### Nur Frontend

```
pnpm dev:web
```

### Nur Backend

```
pnpm dev:api
```

---

## Environment Variablen

### Frontend (`apps/web/.env`)

```
VITE_API_BASE_URL=http://localhost:3000
```

### Backend (`apps/api/.env`)

```
PORT=3000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret
```

Siehe `.env.example` Dateien für vollständige Übersicht.

---

## Architektur

### API

- REST API mit Express
- Validierung über Zod (shared)
- Datenbank: MongoDB (Mongoose)

### Frontend

- State Management mit Pinia
- Form Handling mit vee-validate
- API Kommunikation über Axios (`http.ts`)

### Shared

- zentrale Quelle für:
  - Address
  - CreateOrderInput
  - Zod Schemas

Ziel: keine doppelte Typdefinition.

---

## Best Practices

### Shared verwenden

```
import { createOrderSchema } from '@nj-botanical/shared';
```

### Nicht machen

- Typen doppelt definieren
- Backend Models ins Frontend ziehen

---

### Environment Variablen

- Frontend: nur `VITE_*`
- Backend: Secrets erlaubt

---

### API Calls

- Axios Instanz nutzen (`http.ts`)
- Token wird automatisch angehängt

---

## Scripts

### Global (Root)

```
pnpm dev        → startet alles
pnpm build      → baut alle Apps
pnpm format     → formatiert alles
```

### App-spezifisch

```
pnpm --filter web dev
pnpm --filter api dev
```

---

## Validierung

- Zod Schemas liegen in `packages/shared`
- werden verwendet in:
  - Frontend (vee-validate)
  - Backend (Request Validation)
