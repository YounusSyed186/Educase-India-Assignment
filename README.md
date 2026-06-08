# PopX React JS Assignment

Pixel-perfect React implementation of the PopX mobile app design provided for the **React JS Intern/Fresher qualifier task** by **Educase India**.

The assignment required recreating the Adobe XD mobile app screens in React JS, keeping the mobile interface centered on the webpage, and enabling smooth navigation between all pages.

## Live Links

- **GitHub Repository:** Add your public repository link here
- **Hosted Project:** Add your Vercel, Netlify, or hosting link here
- **Adobe XD Reference:** https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd

## Project Overview

This project recreates the provided PopX mobile application UI with close attention to layout, typography, colors, spacing, borders, and screen positioning. The app is built as a fixed mobile artboard and centered on desktop screens to match the assignment requirement.

The implementation includes:

- Welcome screen
- Sign in screen
- Create account screen
- Account settings screen
- Route-based navigation between screens
- Fixed `375px x 812px` mobile app layout
- Centered mobile viewport on desktop
- Subtle app frame with border and shadow
- Pixel-focused styling based on the Adobe XD measurements

## Tech Stack

- React
- TypeScript
- Vite
- React Router DOM
- CSS
- ESLint
- Prettier
- pnpm

## Features

- Mobile-first app simulation inside a centered web page
- Pixel-aligned PopX UI screens
- React Router navigation
- Reusable input and button components
- Rubik font loaded through Google Fonts
- Dedicated profile image asset
- Accessible form labels and keyboard-friendly controls
- Production build support

## Routes

| Route      | Screen                  |
| ---------- | ----------------------- |
| `/`        | Welcome screen          |
| `/signup`  | Create account screen   |
| `/login`   | Sign in screen          |
| `/account` | Account settings screen |

## Navigation Flow

- Clicking **Create Account** on the welcome screen opens the signup page.
- Clicking **Already Registered? Login** opens the login page.
- Submitting the signup form opens the account settings page.
- Submitting the login form opens the account settings page.
- Browser back and forward navigation works through React Router.

## Getting Started

### Prerequisites

Install Node.js and pnpm before running the project.

```bash
node -v
pnpm -v
```

### Installation

```bash
pnpm install
```

### Run Locally

```bash
pnpm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173/
```

## Available Scripts

```bash
pnpm run dev
```

Starts the development server.

```bash
pnpm run build
```

Creates a production-ready build in the `dist` folder.

```bash
pnpm run preview
```

Previews the production build locally.

```bash
pnpm run lint
```

Runs ESLint checks.

```bash
pnpm run format
```

Formats the codebase using Prettier.

## Deployment

The project can be deployed on Vercel, Netlify, or any static hosting platform.

### Vercel

1. Push the project to a public GitHub repository.
2. Import the repository in Vercel.
3. Use the following settings:
   - Framework Preset: `Vite`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
4. Deploy and copy the generated hosted URL.

### Netlify

1. Push the project to a public GitHub repository.
2. Import the repository in Netlify.
3. Use the following settings:
   - Build Command: `pnpm run build`
   - Publish Directory: `dist`
4. Deploy and copy the generated hosted URL.

## Assignment Context

This project was created for the **Educase India React JS Development Internship** qualifier task.

The task requirements were:

- Code the given Adobe XD design in React JS.
- Keep the code neat, clean, and well formatted.
- Make the design pixel-perfect.
- Center the mobile app interface on the webpage.
- Implement seamless and efficient navigation between pages.
- Share a public GitHub repository link.
- Share a hosted project link.

## Quality Checks

Before submission, run:

```bash
pnpm run lint
pnpm run build
```

Both commands should complete successfully.

## Submission Checklist

- Public GitHub repository created
- Hosted project deployed
- GitHub link added to the application form
- Hosted link added to the application form
- Resume link ready
- Contact number and email ready
- Project tested on desktop browser
- All routes checked manually

## Candidate Details

Fill these before submitting if you want to keep them in the repository:

- **Name:** Your Name
- **React Skill Rating:** Excellent / Good / Average
- **Resume Link:** Add resume link
- **Contact Number:** Add contact number
- **Email:** Add email address
- **HTML/CSS/JS Experience:** Yes
- **Node.js Experience:** Add your answer
- **React Native / React JS Experience:** Add your answer

## Project Structure

```text
src/
  assets/
    profile-photo.png
  App.css
  App.tsx
  index.css
  main.tsx
```

## Notes

The mobile app screen is implemented as a fixed `375px x 812px` artboard with a `#F7F8F9` background. The surrounding webpage background is white, and the app has a subtle border and shadow to visually separate it from the page.
