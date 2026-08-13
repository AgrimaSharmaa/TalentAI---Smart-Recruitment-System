# TalentAI — AI-Powered Smart Recruitment Website

A fully working, single-page AI recruitment platform powered by Claude (Anthropic). Host it free on GitHub Pages in minutes.

## Features

- **Resume Analyzer** — Paste a job description + resume, get a match score, strengths, gaps, and hiring recommendation
- **Job Description Generator** — Describe a role in plain English, get a complete, inclusive JD
- **Candidate Screener** — Get tailored screening questions + evaluation rubric for any candidate-role pair
- Beautiful dark UI with animated background, floating cards, and responsive design

## Quick Start

### 1. Get an Anthropic API Key
Sign up at [console.anthropic.com](https://console.anthropic.com) → API Keys → Create Key

### 2. Add Your API Key
Open `app.js` and replace line 10:
```js
const ANTHROPIC_API_KEY = "YOUR_API_KEY_HERE";
```
with your actual key:
```js
const ANTHROPIC_API_KEY = "sk-ant-api03-...";
```

### 3. Host on GitHub Pages

1. Create a new GitHub repository (e.g. `talentai`)
2. Upload all 3 files: `index.html`, `style.css`, `app.js`
3. Go to **Settings → Pages → Source → Deploy from branch → main**
4. Your site will be live at `https://yourusername.github.io/talentai`

## File Structure

```
├── index.html   # Main page with all UI sections
├── style.css    # All styles (dark theme, animations, responsive)
├── app.js       # AI logic — calls Anthropic API directly from browser
└── README.md    # This file
```

## Tech Stack

- Pure HTML/CSS/JS — zero frameworks, zero build steps
- Anthropic Claude API (claude-opus-4-5) via direct browser fetch
- Google Fonts (Syne + DM Sans)
- Fully static — works on GitHub Pages, Netlify, Vercel, or any host

## Security Note

This demo puts the API key directly in client-side JS (suitable for personal/internal use). For a production app with public traffic, route API calls through a backend server to keep the key secret.

## Built by

TalentAI — AI-Powered Recruitment · Powered by Claude (Anthropic)
