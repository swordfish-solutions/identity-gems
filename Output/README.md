# Identity Gems — Prayer Ministry & Scripture Declarations App

A mobile-first application designed for **Evangelical and Charismatic prayer ministry**, centered on a believer’s identity in Christ.

The app features **73 biblical identity statements**, each paired with a symbolic **gemstone** and curated **Bible verses** compiled directly from the ministry documents.

---

## 🌟 Key Features

1. **Light & Clean Sacred Design**:
   - Ethereal, clean aesthetic with soft alabaster backgrounds, celestial gold accents, and high-contrast typography designed for effortless reading aloud in dim sanctuaries or bright ministry settings.
2. **Scrollable 3-Across Gemstone Grid**:
   - Custom-tailored mobile layout showing 3 gemstones across on phone screens.
   - Displays gemstone image, gemstone name, and identity statement.
3. **Instant Search**:
   - Filter all 73 gemstones in real time by typing any word from the **identity statement** (e.g. *Warrior*, *Healed*, *Adopted*, *Peace*) or the **gemstone name** (e.g. *Obsidian*, *Sapphire*, *Emerald*).
   - Supports deep search into scripture passages as well.
4. **Favourites & Quick Access**:
   - Tap the heart icon or **long-press** any gemstone card (with haptic feedback) to mark or unmark as a favourite.
   - Tap the **Favourites** button in the header to view your curated list of frequently ministered statements.
5. **Full Scripture Detail View**:
   - Prominently displays the Identity Declaration banner, gemstone name, and gemstone image.
   - Lists every associated Bible verse with clear scripture reference badges (e.g. *Deuteronomy 20:1–4*).
   - One-tap **Copy Verse** and **Share** buttons to text scriptures to the person being ministered to.
   - Text size toggle (`Aa` / `Aa+` / `Aa++`) for comfortable reading.
   - Previous / Next gemstone navigation buttons at the bottom.
6. **How to Use This App Guide**:
   - Dedicated pastoral instructions on hearing from the Holy Spirit, discerning identity statements, and declaring scripture over people.
7. **100% Offline & No Login Required**:
   - Zero external databases. All 73 documents (1,262 Bible verses) and all gemstone images are built directly into the app and cached via a Service Worker (`sw.js`).
   - Works completely offline without internet or cellular reception.

---

## 📱 How to Use on iPhone & Android

### **On iPhone (Safari)**
1. Open the app link or `index.html` in Safari.
2. Tap the **Share** button (the square with an upward arrow at the bottom).
3. Scroll down and tap **"Add to Home Screen"**.
4. Tap **"Add"**. The app will appear on your iPhone home screen with its custom gemstone icon and run fullscreen like a native app!

### **On Android (Chrome)**
1. Open the app link or `index.html` in Google Chrome.
2. Tap the **Three Dots (Menu)** in the top-right corner.
3. Tap **"Add to Home screen"** or **"Install app"**.
4. Tap **"Install"**. The app will install directly to your app drawer and home screen.

---

## 💻 How to Run Locally

### **Option 1: Direct File Open**
Double-click `index.html` to open it immediately in any web browser (Chrome, Safari, Edge, Firefox). The dataset is bundled as `gems_data.js`, so it loads offline with zero CORS restrictions.

### **Option 2: Using Any Local Web Server**
To test full PWA installation and Service Worker caching locally:
- **Python**: `python -m http.server 8080`
- **Node**: `npx serve`
- **VS Code**: Right-click `index.html` → *Open with Live Server*

Then open `http://localhost:8080` in your browser.

---

## 📁 File Structure

```text
Identity Gems/
├── index.html                 # Main application structure & views
├── styles.css                 # Light & clean design system (3-across grid, responsive mobile)
├── app.js                     # Reactive application logic, search, long-press, favourites
├── gems_data.js               # Bundled JavaScript dataset (all 73 gems & 1,262 verses)
├── gems_data.json             # Pure JSON dataset
├── manifest.json              # Web App Manifest for Android & iOS installation
├── sw.js                      # Service Worker for 100% offline caching
├── assets/
│   ├── menu-stone.jpg         # Brand cover stone
│   ├── icon-192.png           # App icon (192x192)
│   ├── icon-512.png           # App icon (512x512)
│   ├── apple-touch-icon.png   # Apple touch icon (180x180)
│   └── gems/                  # Optimized gemstone images (gem-1.png to gem-73.jpeg)
├── Identity Gem documents/    # Original 73 Word documents
├── Identity Gem images/       # Original gemstone images
└── List of statements and gems.xlsx # Original Excel list
```

---

## 💎 Complete List of 73 Gemstones & Identity Statements

| # | Identity Statement | Gemstone | Scripture Verses |
|---|--------------------|----------|------------------|
| 1 | A Warrior | Obsidian | 49 Passages |
| 2 | Chosen, Called | Citrine | 32 Passages |
| 3 | Saved | Sunstone | 28 Passages |
| 4 | Redeemed | Red Jade | 19 Passages |
| 5 | Forgiven to Forgive | Fluorite | 22 Passages |
| 6 | Justified | Diamond | 15 Passages |
| 7 | Reconciled to God | Chrysoberyl | 14 Passages |
| 8 | Made Righteous | London Blue Topaz | 25 Passages |
| 9 | Accepted | Aquamarine | 12 Passages |
| 10 | Cleansed | Moissanite | 22 Passages |
| 11 | Sanctified | Sapphire | 20 Passages |
| 12 | Delivered | Quartz | 13 Passages |
| 13 | Born Again | Kunzite | 13 Passages |
| 14 | Made Holy | Champagne Diamond | 16 Passages |
| 15 | United with Christ | Ametrine | 18 Passages |
| 16 | Made Alive | Green Topaz | 13 Passages |
| 17 | A New Creation | Green Obsidian | 16 Passages |
| 18 | Dead to Sin | Smokey Quartz | 12 Passages |
| 19 | Free | Fire Opal | 15 Passages |
| 20 | Adopted | Amethyst | 14 Passages |
| 21 | Royalty, Crowned | Gold Crown | 17 Passages |
| 22 | A Child of God, Heir | Morganite | 18 Passages |
| 23 | Healed | Heliodor | 26 Passages |
| 24 | A Vessel of Goodness | Garnet | 15 Passages |
| 25 | A Vessel of Mercy | Rhodolite Garnet | 14 Passages |
| 26 | Given Peace | Olive Quartz | 21 Passages |
| 27 | Given Rest | Sky Blue Topaz | 18 Passages |
| 28 | Comforted | Rose Quartz | 19 Passages |
| 29 | Eternally Secure | Emerald | 16 Passages |
| 30 | Known & Seen by God | Grandidierite | 16 Passages |
| 31 | Beloved | Black Pearl | 20 Passages |
| 32 | Precious | Pad. Sapphire | 13 Passages |
| 33 | Honored, Unashamed | White Pearl | 17 Passages |
| 34 | For A Purpose | Opal | 14 Passages |
| 35 | Spirit Filled | Blue Opal | 19 Passages |
| 36 | A Temple | Tanzanite | 14 Passages |
| 37 | A Priest of the Most High | Peridot | 16 Passages |
| 38 | An Ambassador, Witness | Copper Nugget | 15 Passages |
| 39 | A Fragrant Aroma | Mother of Pearl | 12 Passages |
| 40 | Citizen of Heaven | Gold Street | 15 Passages |
| 41 | Made Rich | Silver coin | 21 Passages |
| 42 | Provided for | Peacock Tourmaline | 16 Passages |
| 43 | Trusting | Tourmaline | 18 Passages |
| 44 | Hidden, Refuge | Hiddenite | 17 Passages |
| 45 | Faith Filled, Believing | Gold Bar | 19 Passages |
| 46 | An Imitator of Christ | Cubic Zirconia | 14 Passages |
| 47 | An Exile | Moonstone | 12 Passages |
| 48 | Tested | Pure Gold | 16 Passages |
| 49 | Resilient | Ruby | 17 Passages |
| 50 | Strong, Bold | Spinel | 18 Passages |
| 51 | Fearless | Mandarin Garnet | 23 Passages |
| 52 | Salt and Light | Yellow Diamond | 14 Passages |
| 53 | Victorious | Mystic Topaz | 20 Passages |
| 54 | Bearing Fruit | Watermelon Tourmaline | 15 Passages |
| 55 | Loving | Pink Pearl | 18 Passages |
| 56 | Peacemaker | Moldavite | 14 Passages |
| 57 | Patient | Geode | 14 Passages |
| 58 | Kind | Turquoise | 16 Passages |
| 59 | Self-Controlled | Tiger's Eye | 15 Passages |
| 60 | Forgiving | Fluorite | 14 Passages |
| 61 | I am Repentant | Agate | 20 Passages |
| 62 | Obeying, Submitting | Gold Earrings | 16 Passages |
| 63 | Abiding | Alexandrite | 14 Passages |
| 64 | Thirsty, Yearning for God | Blue Spinel | 16 Passages |
| 65 | Prayerful | Iolite | 18 Passages |
| 66 | Discerning | Demantoid Garnet | 15 Passages |
| 67 | A Worshipper | Imperial Topaz | 21 Passages |
| 68 | Content | Swiss Blue Topaz | 13 Passages |
| 69 | Humble | Oakstone | 18 Passages |
| 70 | Hopeful | Amber | 18 Passages |
| 71 | Joyful | Jelly Opal | 31 Passages |
| 72 | A part of the Bride | Gold Band | 17 Passages |
| 73 | Resurrected | Tsavorite Garnet | 11 Passages |
