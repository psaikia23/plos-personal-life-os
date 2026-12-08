# PLOS — Personal Life Operating System

A GitHub-ready Next.js starter for a premium personal operating system dashboard.

**Core philosophy:** Capture everything. Organise intelligently. Execute consistently. Measure progress. Improve continuously.

## Included in this starter

- Responsive executive dashboard with navy, white and grey styling
- Sidebar navigation for Overview, My Day, Tasks, Calendar, Professional, Health, Finance, Goals, Business, Family, AI, Reports, Integrations, Notifications and Settings
- Interactive task manager: add, search, update status, complete and delete tasks
- Habit completion toggles
- Finance entry capture and basic income/expense/net cash-flow summary
- Goal progress cards
- Productivity trend chart (illustrative demo series)
- Quick-add menu
- Browser local-storage persistence for tasks, habits and finance entries
- Supabase-ready client placeholder
- Integration configuration placeholders

> This is a functional starter prototype, not yet a production-ready personal data platform. Several modules are structured starter workspaces and need their own forms, database models and workflows.

## Requirements

- Node.js 20 or later
- npm
- GitHub account
- Vercel account (for deployment)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The app works without Supabase credentials using demo data stored in the browser.

## Upload to GitHub — easiest method

1. Create a new GitHub repository named `plos-personal-life-os`.
2. Extract this ZIP file on your computer.
3. Open the new repository and choose **Add file → Upload files**.
4. Upload the contents of the extracted `plos-github-starter` folder (not the ZIP itself).
5. Commit the files to the `main` branch.

### Or use Git from Terminal

```bash
git init
git add .
git commit -m "Initial PLOS application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/plos-personal-life-os.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Deploy with Vercel

1. Sign in to Vercel.
2. Select **Add New → Project**.
3. Import `plos-personal-life-os` from GitHub.
4. Keep the detected framework as Next.js.
5. Add environment variables only when configuring the relevant service.
6. Select **Deploy**.

## Optional Supabase configuration

1. Create a Supabase project.
2. Copy its project URL and anon/public key.
3. Add these values in Vercel Project Settings → Environment Variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. Redeploy.

The starter includes `lib/supabase.ts`, but application records are not yet persisted to Supabase. Before using real personal information, implement database tables, authentication and row-level security policies.

## Integrations

The Integrations page contains setup placeholders for Google Calendar, Gmail, Google Sheets/Excel, Google Drive, WhatsApp Business Cloud API and OpenAI. These services are **not connected** in this starter. OAuth flows, server-side API routes, provider webhooks, sync jobs, permission scopes and delivery status handling must be implemented and tested before showing a connected state.

Keep private credentials server-side. Never commit `.env.local` or secret keys to GitHub. `.env.example` contains blank placeholders only.

## Important implementation notes

- Task, habit and finance persistence currently uses browser local storage.
- Demo values are illustrative and should be replaced with verified records.
- The dashboard score is a starter calculation based on task completion (55%) and habit completion (45%). It is not yet the full weighted PLOS score in the product specification.
- Finance features are for tracking and analysis only. No payments, transfers or investments are executed.
- Calendar, Professional, Health, Business, Family and other module routes are starter workspaces that should be expanded with module-specific forms, data models and reporting.
- Add authentication and access controls before storing sensitive personal records.

## Suggested development milestones

1. Add Supabase schema, authentication and row-level security.
2. Implement full task fields, recurring tasks, subtasks, reminders and calendar views.
3. Add complete health, workout and nutrition tracking.
4. Add finance budgets, assets, liabilities and net-worth history.
5. Add goal hierarchy, milestones and habit schedules.
6. Implement Google OAuth and calendar/email sync adapters.
7. Add server-side AI endpoints with data grounding and approval gates.
8. Add automated reports and notification delivery.

## Project structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  Dashboard.tsx
  ModulePage.tsx
  Sidebar.tsx
  TaskManager.tsx
lib/
  demo-data.ts
  storage.ts
  supabase.ts
  types.ts
```
