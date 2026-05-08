#  Project Portfolio

A single-page React application for managing and displaying a portfolio of projects. Supports filtering by category, adding new projects, and toggling dark/light mode.

---
## Website Domain

      `https://company-s-project-portfolio.vercel.app/`

---

##  Features

- View all projects in a clean list layout
- Filter projects by category (Web Development, Design, Marketing)
- Add new projects with a name and category
- Toggle between dark and light mode
- Fully component-based React architecture

---

##  Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| Vite | Dev server and build tool |
| CSS Modules | Component-scoped styling |
| React Router DOM | Client-side routing |

---

##  Project Structure

```
src/
├── App.jsx                  # Root component — holds state and routes
├── App.css                  # Global styles
├── main.jsx                 # Entry point — wraps app in BrowserRouter
│
├── pages/
│   ├── Home.jsx             # Main portfolio page
│   └── Login.jsx            # Login page
│
└── components/
    ├── List.jsx             # Category filter dropdown
    ├── Add.jsx              # Add new project form
    └── Dark.jsx             # Dark/light mode toggle
```
##  Screenshots

![Filter Feature](./src/assets/image1.png)
![Add Project Feature](./src/assets/image2.png)
---

##  Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

1. Clone the repository

```bash
git clone https://github.com/Aucire/project-portfolio.git
cd project-portfolio
```

2. Install dependencies

```bash
npm install
```

3. Install React Router

```bash
npm install react-router-dom
```

4. Start the development server

```bash
npm run dev
```

5. Open your browser at `http://localhost:5173`

---

##  Component Breakdown

### `App.jsx`

The root component. Owns the `projects` array in state and passes down the `handleAdd` function to the `Add` component.

**State:**
- `projects` — the full array of project objects
- `selected` — the currently active filter category
- `theme` — boolean controlling dark/light mode

**Key logic:**
```jsx
const filtered = selected === "All"
  ? projects
  : projects.filter(project => project.category === selected)
```

---

### `components/List.jsx`

A controlled `<select>` dropdown for filtering projects by category. Receives `selected` and `setSelected` as props from `App.jsx`.

**Props:**

| Prop | Type | Purpose |
|---|---|---|
| `selected` | string | Currently active category |
| `setSelected` | function | Updates the active category |

---

### `components/Add.jsx`

A form for adding new projects. Manages its own local input state and calls `onAdd` prop to send the new project up to `App.jsx`.

**Props:**

| Prop | Type | Purpose |
|---|---|---|
| `onAdd` | function | Receives name and category, adds project to state |

**Local state:**
- `addedpro` — tracks the project name input
- `addedCat` — tracks the project category input

---

### `components/Dark.jsx`

A toggle button for switching between dark and light mode. Receives `theme` and `setTheme` as props.

**Props:**

| Prop | Type | Purpose |
|---|---|---|
| `theme` | boolean | Current theme state |
| `setTheme` | function | Toggles the theme |

---

##  Data Structure

Each project object follows this shape:

```js
{
  id: 1,                          // unique number
  name: "E-Commerce Platform",    // project title
  category: "Web Development"     // one of: Web Development, Design, Marketing
}
```

---

##  Data Flow

```
App.jsx (owns projects state)
│
├── passes filtered list        →  renders <ol> of project items
├── passes selected, setSelected →  <List /> (filter dropdown)
├── passes onAdd                →  <Add />  (add form)
└── passes theme, setTheme      →  <Dark /> (theme toggle)
```

When a new project is added:

```
User fills form in <Add />
      ↓
handleClick calls onAdd(name, category)
      ↓
App.jsx runs setProjects([...projects, newProject])
      ↓
React re-renders — new project appears in the list
```

---

##  Routing

| Path | Component | Description |
|---|---|---|
| `/` | `Home.jsx` | Main portfolio page |
| `/login` | `Login.jsx` | Login page |

Navigation uses React Router's `<Link>` component — no full page reloads.

```jsx
<Link to="/login">Login</Link>
```

---

##  Known Limitations

- Projects are stored in component state — data resets on page refresh
- No backend or database connected
- Authentication on the login page is not yet implemented
- Category options in the `<Add />` form are free-text; no validation against existing categories

---

##  Potential Improvements

- Persist projects to `localStorage` so data survives a refresh
- Add a delete button per project
- Replace the free-text category input in `<Add />` with a `<select>` matching the filter options
- Connect to a REST API or Firebase for persistent storage
- Implement real authentication on the login page

---

##  License

MIT