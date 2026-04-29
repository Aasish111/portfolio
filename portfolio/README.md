# Aasish Reddy Gorrepati — Portfolio

A personal portfolio website built with **React + React Router**, deployed via **GitHub Pages**.

## 🚀 Tech Stack

- React 18
- React Router DOM v6 (HashRouter for GitHub Pages)
- Vite (build tool)
- gh-pages (deployment)
- CSS custom properties (no UI library)

## 📁 Project Structure

```
src/
├── App.jsx            # Router setup
├── index.css          # Global design system & CSS variables
├── components/
│   ├── Navbar.jsx     # NavLink navigation
│   └── Navbar.css
└── pages/
    ├── Home.jsx       # About Me, Skills, Contact
    ├── Home.css
    ├── Projects.jsx   # Projects with GitHub links
    └── Projects.css
```

## 🛠️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## 🌐 Deploy to GitHub Pages

### Step 1 — Create a GitHub Repository
1. Go to github.com → New Repository
2. Name it `portfolio` (must match vite.config.js `base`)
3. Push your code:
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2 — Update homepage in package.json
```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/portfolio"
```

### Step 3 — Deploy
```bash
npm run deploy
```

This will:
1. Run `npm run build` → creates `/dist` folder
2. Push `/dist` to the `gh-pages` branch automatically

### Step 4 — Enable GitHub Pages
1. Go to your repo → Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: **gh-pages** / root
4. Save → your site is live in ~2 minutes!

## 📸 Adding Your Profile Photo

Replace the initials avatar in `Home.jsx`:
```jsx
// Find the avatar-placeholder div and replace with:
<img src="/portfolio/profile.jpg" alt="Aasish" className="avatar-img" />
```
Place `profile.jpg` in the `/public` folder.

## ✏️ Customizing

- **Personal info**: Edit `src/pages/Home.jsx` (contact section)
- **Projects**: Edit `src/pages/Projects.jsx` (update GitHub links!)
- **Colors**: Edit CSS variables in `src/index.css`
- **College email**: Update in `Home.jsx` contact section
