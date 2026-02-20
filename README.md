# Netflix-style Movie App

React (Vite) frontend with auth and OMDb movie search.

## Setup

```bash
npm install
cp .env.example .env
# Set VITE_OMDB_API_KEY in .env
npm run dev
```

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run preview` – preview production build

## Structure

- `src/components` – Navbar, MovieCard, ProtectedRoute, etc.
- `src/context` – AuthContext (login/signup/logout, localStorage)
- `src/pages` – Login, Signup, Dashboard
- `src/services` – omdbService (OMDb API)

## Git

From the project root (with Git installed):

```bash
git init
git add .
git commit -m "Initial commit: Netflix-style movie app with auth and OMDb"
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```
