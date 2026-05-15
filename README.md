# NutriCoach 🌿

Coach nutrizionale personale — PWA installabile su iOS e Android.

## Setup

### 1. Installa le dipendenze

```bash
npm install
```

### 2. Configura l'API key di Anthropic

Copia il file di esempio:
```bash
cp .env.local.example .env.local
```

Poi inserisci la tua API key in `.env.local`:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

**Come ottenere l'API key:**
1. Vai su [console.anthropic.com](https://console.anthropic.com)
2. Registrati o accedi
3. Vai su **API Keys** → **Create Key**
4. Copia la chiave e incollala nel file `.env.local`

> ⚠️ Non condividere mai la tua API key e non committarla su GitHub. Il file `.env.local` è già nel `.gitignore`.

### 3. Avvia in sviluppo

```bash
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`

---

## Build e Deploy

### Build

```bash
npm run build
```

I file ottimizzati verranno generati nella cartella `dist/`.

### Deploy su Vercel (consigliato, gratuito)

1. Carica il repo su GitHub
2. Vai su [vercel.com](https://vercel.com) → **Add New Project**
3. Importa il repo
4. Nelle **Environment Variables** aggiungi `VITE_ANTHROPIC_API_KEY` con la tua chiave
5. Click **Deploy**

### Deploy su Netlify

1. Vai su [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
2. Collega il repo
3. Build command: `npm run build` | Publish directory: `dist`
4. Nelle **Environment variables** aggiungi `VITE_ANTHROPIC_API_KEY`
5. Click **Deploy**

---

## Installare la PWA sul telefono

### iOS (iPhone/iPad)
1. Apri l'app in **Safari** (non Chrome)
2. Tocca il pulsante **Condividi** ⬆️ in basso
3. Scorri e tocca **"Aggiungi alla schermata Home"**
4. Tocca **"Aggiungi"** in alto a destra

### Android
1. Apri l'app in **Chrome**
2. Tocca i tre puntini ⋮ in alto a destra
3. Tocca **"Aggiungi alla schermata Home"** o **"Installa app"**

> ⚠️ **Importante su iOS**: Safari cancella i dati delle PWA non installate dopo ~7 giorni di inattività. Installa l'app sulla schermata Home per non perdere la tua dispensa.

---

## Stack tecnico

- **Vite** + **React 18** + **JavaScript**
- **Tailwind CSS** (verde sage + terracotta)
- **lucide-react** per le icone
- **vite-plugin-pwa** per manifest e service worker
- **idb-keyval** per la persistenza (IndexedDB)
- **Anthropic API** (claude-sonnet-4-5) per AI
