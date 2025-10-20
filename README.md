# Flatmate Finder

## Stack and Tools
- Next.js (App Router, TypeScript)
- SQLite with Drizzle ORM
- Tailwind CSS
- react-hook-form for forms
- UI Avatars API for mock profile images (generated based on full name)

## Setup Instructions
1. Clone repo: `git clone <repo-url>`
2. Install deps: `npm install`
3. Run migrations: `npm run db:generate && npm run db:migrate`
4. Start dev server: `npm run dev`
5. Visit http://localhost:3000

## How LinkedIn Image Fetching Was Handled
Used placeholder via UI Avatars API: `https://ui-avatars.com/api/?name=<name>`. No real LinkedIn fetch due to auth requirements.

## Tradeoffs/Next Steps
- Tradeoff: Simple client-side filtering for search (fine for small scale); server-side for larger datasets.
- Next: Add authentication, pagination, real LinkedIn integration with OAuth.