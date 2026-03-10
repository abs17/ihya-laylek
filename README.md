# 🌙 10 Last Nights of Ramadan — Night Worship Planner

> **Adhkār & Duaʿ Husn al muslim — API Aladhan**  
> A personal, offline-capable Progressive Web App for the last 10 nights of Ramadan.

---

## ✨ Features

### 📍 Location & Prayer Times
- Auto-detects your GPS location or lets you enter a city manually.
- Fetches real-time prayer times via the **Aladhan API** (Fajr, Maghrib, Isha).
- Displays night length, midnight, and last-third start time.

### ⏱ Live Countdowns
- **Until Fajr** — real-time countdown to the end of the night.
- **Last Third In** — countdown to the most blessed portion of the night.
- Both update every second.

### 🗓 Night Timeline
- Visual progress bar spanning Maghrib → Fajr.
- Live cursor showing your current position in the night.
- Markers for midnight and the last third.
- Key events displayed inline (Isha, Tahajjud, Dua, Suhoor…).

### 📅 Ramadan Calendar
- Monthly calendar with Hijri dates displayed on each day.
- Odd nights (21, 23, 25, 27, 29 of Ramadan) visually highlighted.
- Laylat Al-Qadr (27th) specially marked.
- Navigate months with previous/next controls.
- Color legend for today, odd nights, and Laylat Al-Qadr.

### ✅ Night Schedule (Task Manager)
- Pre-loaded suggested template of worship tasks (Tarawih, Quran, Tahajjud, Dua…).
- Add, edit, reorder, and delete tasks freely.
- Set duration, time slot (after Maghrib, after Isha, last third, before Fajr), and color.
- Per-task countdown timer with a progress bar.
- Mark tasks as complete.

### 📈 Tonight's Score
- Circular progress indicator showing overall night completion percentage.
- Breaks down score by individual tasks.

### 📖 Quran Khatmah Tracker
- 60-Hizb tracker over 10 nights (6 Hizb/night).
- Visual dot grid + progress bar.
- Track your daily Quran reading goal.

### 🌙 Odd Nights Tracker
- Cards for each odd night (21–29) with special highlight on 27.
- Log a personal note per night.
- Visual progress bar per night.
- Badge showing number of duas saved per night.

### 🤲 Duaʿ Journal
- Write and save personal duas during the night.
- Tag by category: General, Ākhirah, Dunyā, Family, Health, Istighfār.
- Scrollable history of saved duas with timestamp and category badge.
- Delete individual entries on hover.

### 📿 Adhkār & Authentic Duaʿ
- Three tabs: **Morning Adhkār**, **Evening Adhkār**, **Night Duaʿ**.
- Content sourced from **Hisnul Muslim** via the **Aladhan API**.
- Each dhikr card shows Arabic text, transliteration/translation, and repetition count.
- Interactive counter button — tap to count recitations with a progress bar.
- Paginated display with dot navigation.

### 🕐 Live Clock & Hijri Date
- Real-time clock (HH:MM:SS) in the header.
- Current Gregorian and Hijri dates displayed, with Umm al-Qura calendar support.

### 🌍 Multilingual (4 Languages)
Fully translated UI in:
- 🇬🇧 English
- 🇫🇷 French
- 🇪🇸 Spanish
- 🇸🇦 Arabic (RTL layout)

### 📲 PWA — Progressive Web App
- Installable on iOS and Android ("Add to Home Screen").
- Service Worker caches the app for **offline use**.
- Custom app icon and manifest.
- Install prompt banner when supported by the browser.

---

## 🔌 External API

| Service | Usage |
|---|---|
| [Aladhan API](https://aladhan.com/prayer-times-api) | Prayer times by coordinates or city name |
| [Aladhan Adhkar API](https://aladhan.com) | Morning, evening, and night adhkār content |

---

## 🛠 Technical Stack

- **Pure HTML / CSS / Vanilla JavaScript** — no framework, no build step.
- Single-file application (`index.html`).
- Local state persistence via `localStorage`.
- RTL/LTR layout switching via `dir` attribute on `<html>`.
- Google Fonts: Noto Naskh Arabic, Amiri, Playfair Display, IBM Plex Mono.

---

## ⚠ License Notice

> Free to use, share & benefit from — for the sake of Allah alone.  
> **Not permitted for commercial use.**

---

*وَقْفٌ لِلَّهِ تَعَالَى — Dedicated to Allah Most High*  
*— Mounir Abu Souleymane*
