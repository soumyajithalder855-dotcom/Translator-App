# Lingua Bridge — AI Translator App
### Pinnacle Lab Internship Project

An AI-powered, real-time translation web app. Type a sentence, pick a source
and target language, and the app "bridges" the two — turning your text into
its translation instantly, right in the browser.

---

## ✨ Features

- **Real-time translation** across 20 languages (English, Hindi, Bengali,
  Spanish, French, Chinese, Japanese, Arabic, and more)
- **One-click language swap** between source and target
- **Live character counter** with a 500-character limit per request
- **Copy-to-clipboard** for the translated text
- **Keyboard shortcut** — `Ctrl/Cmd + Enter` to translate without touching the mouse
- **Animated "bridge"** between the two text panels that comes alive while
  a translation is in flight
- Fully **responsive** — the two-panel layout stacks cleanly on mobile
- Respects `prefers-reduced-motion` for accessibility

## 🧱 Tech stack

| Layer        | Choice                                           |
|--------------|---------------------------------------------------|
| Structure    | HTML5                                              |
| Styling      | Hand-written CSS (custom properties, no framework) |
| Logic        | Vanilla JavaScript (ES6+, `fetch`, `async/await`)  |
| Translation  | [MyMemory Translation API](https://mymemory.translated.net/) — free, no API key required |
| Fonts        | Fraunces (display) + Inter (body) + IBM Plex Mono (data/labels), via Google Fonts |

No build tools, no frameworks, no installs — it's three files that run
directly in a browser.

## 📁 Project structure

```
translator-app/
├── index.html   → page structure & content
├── style.css    → all visual design
├── script.js    → language list, API calls, interactivity
└── README.md    → this file
```

## 🧠 How it works

1. You type a sentence in the **Source** panel and choose a source/target
   language from the dropdowns.
2. Clicking **Translate** (or pressing `Ctrl/Cmd + Enter`) sends a request to:
   ```
   https://api.mymemory.translated.net/get?q=<your text>&langpair=<from>|<to>
   ```
3. The API returns JSON containing the translated text, which is dropped
   into the **Translation** panel.
4. The animated dots along the bridge fire while the request is in flight,
   giving visual feedback that "your words are crossing over."

---

## ▶️ How to run this project — step by step

You do **not** need Node.js, Python, or any installation. This is a static
front-end project — any modern browser can run it directly.

### Option A — Easiest: just open the file
1. Unzip / download the `translator-app` folder onto your computer.
2. Open the folder and **double-click `index.html`**.
3. It opens in your default browser (Chrome, Edge, Firefox) — done!

> Note: some browsers restrict `fetch()` calls on files opened via
> `file://`. If translation doesn't work this way, use Option B instead.

### Option B — Recommended: run with a local server (VS Code)
1. Install **[VS Code](https://code.visualstudio.com/)** if you don't have it.
2. Open the `translator-app` folder in VS Code (`File → Open Folder`).
3. Install the **Live Server** extension (search "Live Server" by Ritwick
   Dey in the Extensions panel, click Install).
4. Right-click `index.html` in the file explorer and choose
   **"Open with Live Server."**
5. Your browser opens automatically at something like
   `http://127.0.0.1:5500/index.html` — the app is now running live, and
   any edits you save will auto-refresh the page.

### Option C — Run with Python's built-in server
If you have Python installed:
1. Open a terminal inside the `translator-app` folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser to `http://localhost:8000`.

### Trying it out
1. Leave **Source** as `English` and **Target** as `Hindi` (the defaults).
2. Type: `Where is the nearest railway station?`
3. Click **Translate** (or `Ctrl/Cmd + Enter`).
4. Watch the bridge animate — the Hindi translation appears on the right.
5. Try the **swap** button (⇄) to reverse the languages, or **Copy** to
   grab the translated text.

---

## 🎓 For your internship submission

You can present this as:
- A **demo**: run it locally (Option B) and walk through the features live.
- A **report**: this README doubles as documentation — feature list, tech
  stack, and architecture are all above.
- A **deployment** (optional, to share a live link): drag-and-drop the
  `translator-app` folder onto [Netlify Drop](https://app.netlify.com/drop)
  or push it to a GitHub repo and enable **GitHub Pages** in the repo
  settings — either gives you a shareable URL in under a minute.

## 🔧 Possible extensions (good "future work" talking points)
- Auto-detect the source language instead of picking it manually
- Add text-to-speech playback for the translated text
- Save recent translations to a local history list
- Add a dark/light theme toggle
- ## Live Demo
- https://effervescent-biscotti-c45100.netlify.app/
