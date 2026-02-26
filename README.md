# CORE – HR Dashboard

A pixel-perfect frontend implementation of the CORE HR "People" module, built for the Omega Orion frontend practical assignment.

## 🔗 Live Demo

Deploy using Vercel or Netlify (see instructions below).

---

## 📸 Screens Implemented

| Screen | Description |
|--------|-------------|
| **People – Grid View** | 4-column responsive card grid with circular avatars, role badge icons, job titles, and colored status dots |
| **People – List View** | Sortable table with employee avatar + ID, department, role, status badge, project dots, and location |
| **People – Org Chart** | Hierarchical org tree view with avatars and reporting structure |

All three views are toggled via the view-switcher icons in the toolbar (matching the Figma design).

---

## ✨ Features

- ⏱ **Live clock** — ticks in real time in the topbar
- 🔍 **Real-time search** — filters by name, ID, role, department, location
- 🔀 **View toggle** — Grid / List / Org Chart with active state
- ↕️ **Sortable columns** — click any column header in List View to sort
- 📄 **Pagination** — configurable rows per page (25 / 50 / 100)
- 📱 **Responsive** — adapts gracefully to tablet and mobile
- 🎨 **CSS Modules** — scoped styles, no conflicts
- ♿ **Accessible** — keyboard navigable, semantic HTML

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 4 | Dev server & bundler |
| CSS Modules | — | Scoped component styling |
| DM Sans | Google Fonts | Body typography |
| Bebas Neue | Google Fonts | Logo display font |
| Inline SVG | — | All icons (no icon library needed) |

**Zero runtime dependencies** beyond React itself.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js ≥ 16
- npm ≥ 7

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/core-hr.git
cd core-hr

# Install dependencies
npm install

# Start dev server
npm run dev
# → Opens at http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output in /dist folder

npm run preview
# Preview production build locally
```

### Deploy to Netlify

```bash
# Option 1: Drag & drop /dist folder at app.netlify.com/drop

# Option 2: CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx         # Left navigation panel
│   ├── Sidebar.module.css
│   ├── Topbar.jsx          # Header with clock, notifications, avatar
│   ├── Topbar.module.css
│   ├── Toolbar.jsx         # Search, action buttons, view toggle
│   ├── Toolbar.module.css
│   ├── GridView.jsx        # 4-column employee card grid
│   ├── GridView.module.css
│   ├── EmployeeCard.jsx    # Individual employee card
│   ├── EmployeeCard.module.css
│   ├── ListView.jsx        # Sortable employee table
│   ├── ListView.module.css
│   ├── OrgChart.jsx        # Hierarchical org tree
│   ├── OrgChart.module.css
│   ├── Pagination.jsx      # Page controls
│   └── Pagination.module.css
├── data/
│   └── employees.js        # Employee data + config constants
├── hooks/
│   └── useClock.js         # Live clock custom hook
├── App.jsx                 # Root component, state management
├── App.module.css
├── index.css               # Global styles + CSS variables
└── main.jsx                # React DOM entry point
```

---

## 📝 Assumptions Made

1. The **two primary screens** from the Figma design are the **Grid View** and **List View** of the People page, toggled via the three view-switcher icons visible in the toolbar.
2. An additional **Org Chart** view was implemented as a bonus (the third icon in the view switcher).
3. Avatar images use **placeholder photos** from randomuser.me since real employee photos were not provided in the assets.
4. The **colored status dots** on employee cards represent project assignments: orange = pending, green = active, blue = completed.
5. The **clock** shows the user's local system time with "MST" as a static timezone label (matching the Figma).
6. Employee data is **mock data** — in a real app this would be fetched from an API.
7. The sidebar collapse button and non-People nav items are **UI-only** (navigation state is managed but only the People page is built as per the assignment scope).
