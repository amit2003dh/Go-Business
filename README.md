# Go Business Referral Dashboard

A web-based referral partner dashboard for tracking referrals, service summaries, earnings, and generating referral links.

## Live Deploy
https://go-business-navy.vercel.app/

## Tech Stack
- Frontend Framework: React (v19)
- Build Tool: Vite
- Routing: React Router (v7)
- Authentication/Storage: Cookies (via js-cookie)
- Styling: Vanilla CSS
- Linting: Oxlint

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your system.

### Installation
Install the project dependencies:
```bash
npm install
```

### Running the Development Server
Start the local development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Building for Production
To build the application for production:
```bash
npm run build
```
This compiles and bundles the code into the `dist` directory.

### Linting
To run the Oxlint linter:
```bash
npm run lint
```

## Project Structure
- `src/components`: Reusable layout components (Navbar, Footer, ProtectedRoute).
- `src/pages`: Main application views (Dashboard, Login, ReferralDetail, NotFound).
- `src/index.css`: Global styles and custom component styling overrides.
