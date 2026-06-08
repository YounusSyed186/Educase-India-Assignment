# PopX React JS Assignment

Pixel-perfect React implementation of the PopX mobile app screens from the provided Adobe XD design.

## Live Links

- **GitHub Repository:** https://github.com/YounusSyed186/Educase-India-Assignment
- **Hosted Project:** https://educase-india-assignment-red.vercel.app/
- **Adobe XD Reference:** https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd

## Overview

This project recreates the PopX mobile UI as a fixed `375px x 812px` app screen centered on the webpage. The layout, spacing, typography, colors, input borders, button sizes, and profile section are implemented from the Adobe XD CSS measurements.

The app includes:

- Welcome screen
- Sign in screen
- Create account screen
- Account settings screen
- Route-based navigation between pages
- Centered mobile app frame with subtle border and shadow

## Design Implementation Notes

The styling is based on the CSS values exported/measured from the design:

- App screen: `375px x 812px`
- App background: `#F7F8F9`
- Primary color: `#6C25FF`
- Text color: `#1D2226`
- Input border: `1px solid #CBCBCB`
- Button radius: `6px`
- Font family: `Rubik`
- Absolute `top`, `left`, `width`, and `height` values are used for pixel alignment

The mobile interface is intentionally built like a design artboard, so the major UI elements use coordinate-based CSS instead of fluid layout spacing.

## Design Assets Used

Assets used from the design/reference screens:

- Profile photo asset for the account settings screen
- Camera icon asset for the profile image badge
- XD-provided color values, text sizes, border radius, shadows, and element coordinates

Asset files are stored in:

```text
src/assets/
  profile-photo.png
  camera-icon.png
```

## Tech Stack

- React
- TypeScript
- Vite
- React Router DOM
- CSS
- ESLint
- Prettier
- pnpm

## Routes

| Route      | Screen                  |
| ---------- | ----------------------- |
| `/`        | Welcome screen          |
| `/signup`  | Create account screen   |
| `/login`   | Sign in screen          |
| `/account` | Account settings screen |

## Navigation Flow

- **Create Account** opens the signup page.
- **Already Registered? Login** opens the login page.
- Login form submission opens the account settings page.
- Signup form submission opens the account settings page.
- Browser back and forward navigation works through React Router.

## Getting Started

Install dependencies:

```bash
pnpm install
```

Run locally:

```bash
pnpm run dev
```

Build for production:

```bash
pnpm run build
```

Preview production build:

```bash
pnpm run preview
```

## Quality Checks

Run these before submission:

```bash
pnpm run lint
pnpm run build
```

## Deployment

Deploy the project on Vercel, Netlify, or any static hosting platform.

Build command:

```bash
pnpm run build
```

Output directory:

```text
dist
```

## Project Structure

```text
src/
  assets/
    camera-icon.png
    profile-photo.png
  App.css
  App.tsx
  index.css
  main.tsx
```
