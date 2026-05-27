# Red Camtech CRM

Red Camtech CRM is a modern Salesforce-inspired CRM for project leads, contacts, companies, deals, proposals, follow-ups, activity logs, reports, and future automation.

It is built with Next.js, TypeScript, Supabase Auth, PostgreSQL via Supabase, Tailwind CSS, and Shadcn-style reusable UI components.

## What Is Included

- Email/password sign up and login through Supabase
- Protected dashboard routes
- Role-ready profiles for Admin, Manager, and Sales Agent
- Dashboard with lead, company, contact, deal, proposal, task, and revenue metrics
- Project Lead module using project-based construction fields
- Contacts, Companies, Deals, Proposals, Tasks, Notes, Communication Logs, Reports, Activity Logs, and Settings pages
- CSV import preview for project leads
- Drag-and-drop deal pipeline board
- Supabase SQL schema with tables, foreign keys, indexes, triggers, and RLS policies

## Local Setup

1. Install the LTS version of Node.js from `https://nodejs.org`.

2. Open PowerShell in this project folder:

```bash
cd "C:\Users\Alma Villaluna\OneDrive\Desktop\Red Camtech"
npm.cmd install
```

3. Create a Supabase project at `https://supabase.com`.

4. In Supabase, open SQL Editor. Copy everything from `supabase/schema.sql`, paste it into the SQL Editor, then click Run.

5. Create a file named `.env.local` in this project folder:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

You can find these values in Supabase under Project Settings > API. Do not share `.env.local`.

6. Run the app:

```bash
npm.cmd run dev
```

Open `http://localhost:3000`.

## Build Check

Before pushing to GitHub or deploying, run:

```bash
npm.cmd run build
```

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial Red Camtech CRM setup"
git branch -M main
git remote add origin your_github_repo_url
git push -u origin main
```

## Vercel Deployment

1. Push this project to GitHub.
2. Go to `https://vercel.com`.
3. Import the GitHub repository.
4. Add these environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Deploy the project.
6. In Supabase Auth settings, add your Vercel URL as an allowed site URL.

## Supabase Auth Redirects

In Supabase, open Authentication > URL Configuration.

Add:

```bash
http://localhost:3000
https://your-vercel-project.vercel.app
```

## Important Notes

- Admins can manage all records.
- Managers are prepared for team-based access.
- Sales Agents are prepared for assigned-record access.
- New users are created as `sales_agent` by default.
- To make a user an Admin, update their `role` in the Supabase `profiles` table.
- Future integrations like email, SMS, AI lead scoring, file uploads, Stripe billing, calendar reminders, Zapier, and Make.com can be added later.

## Main Folders

- `app/` - Next.js pages and layouts
- `components/` - reusable UI and CRM components
- `lib/` - Supabase clients, constants, helpers, and types
- `supabase/schema.sql` - database setup file
- `public/` - public assets, including the Red Camtech logo
