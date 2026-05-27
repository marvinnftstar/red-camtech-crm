# Red Camtech CRM Project Brief

## Project Goal

Build a modern, Salesforce-inspired CRM web application for project-based sales, construction leads, contractors, developers, real estate businesses, legal businesses, startups, lead generation agencies, and sales teams.

The CRM should help teams manage:

* Project leads
* Contacts
* Companies and accounts
* Deals and opportunities
* Proposals
* Tasks and follow-ups
* Meetings and sales schedules
* Activity logs
* Communication history
* Reports and revenue projections

## Current Stack

The selected stack is:

* Next.js
* TypeScript
* Supabase Auth
* Supabase PostgreSQL
* Tailwind CSS
* Shadcn-style reusable UI components
* GitHub
* Vercel

## Current Live Links

* Live CRM: `https://red-camtech-crm.vercel.app/login`
* GitHub repository: `https://github.com/marvinnftstar/red-camtech-crm`
* Local app: `http://localhost:3000`

## Current Build Status

The app has been created, committed, pushed to GitHub, and deployed to Vercel.

Latest verified local command:

```bash
npm.cmd run build
```

The build passed.

## Supabase Setup Completed

The Supabase SQL schema has been run successfully.

Database file:

```text
supabase/schema.sql
```

Tables created:

* `profiles`
* `project_leads`
* `contacts`
* `companies`
* `deals`
* `proposals`
* `tasks`
* `notes`
* `activities`
* `communication_logs`

The schema includes:

* Primary keys
* Foreign keys
* Indexes
* Created and updated timestamps
* Profile creation trigger for new Supabase users
* Row Level Security policies
* Role preparation for Admin, Manager, and Sales Agent

## Supabase Auth Setup

The app uses Supabase email/password authentication.

Authentication features currently included:

* Email/password sign up
* Email/password login
* Logout
* Session handling
* Protected CRM routes
* Redirect unauthenticated users to `/login`
* Store user profiles in Supabase

Supabase Auth URLs should include:

```text
https://red-camtech-crm.vercel.app
https://red-camtech-crm.vercel.app/login
https://red-camtech-crm.vercel.app/dashboard
http://localhost:3000
http://localhost:3000/login
http://localhost:3000/dashboard
```

## Environment Variables

Local environment file:

```text
.env.local
```

This file is private and must not be pushed to GitHub.

Required variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Vercel must also have the same variables in:

```text
Vercel > Project > Settings > Environment Variables
```

After changing Vercel environment variables, redeploy the project.

## Current Screens

The current CRM includes these screens:

* Login
* Dashboard
* Project Leads
* Contacts
* Companies
* Deals
* Proposals
* Tasks
* Calendar
* Import
* Reports
* Activity Logs
* Settings
* Notes
* Communication Logs

## Latest UI Updates

Completed UI changes:

* Simplified login page.
* Centered the login screen.
* Removed unnecessary marketing copy from the login page.
* Kept only the Red Camtech logo, Red Camtech CRM title, and login/sign-up form.
* Removed large dashboard metric icons.
* Changed all currency formatting from US dollars to Philippine pesos.
* Added a Calendar page to the sidebar.

Currency now displays as Philippine Peso, for example:

```text
₱100,000
```

## Dashboard

The dashboard currently shows:

* Total Leads
* Total Contacts
* Total Companies
* Total Deals
* Total Deal Value
* Won Deals
* Lost Deals
* Pending Follow-ups
* Sales Pipeline Summary
* Project Metrics
* Recent Activities
* Monthly Revenue Projection

Dashboard metric icons were removed for a cleaner look.

## Project Leads Module

The Project Leads module uses custom project-based fields instead of generic personal lead fields.

Fields include:

* Project Name
* Developer
* General Contractor
* Project Management
* Mechanical Consultant
* Mechanical Contractor
* Bidders
* Status
* Assigned To
* Notes
* Next Follow-up Date

Lead statuses:

* New
* For Review
* Contacted
* Qualified
* Proposal Needed
* Proposal Sent
* Follow-up
* Negotiation
* Won
* Lost
* On Hold

Current features:

* Add project lead
* Edit project lead
* Delete project lead
* Search project leads
* Filter by status
* Assign project lead
* View lead details
* Store bidders as comma-separated entries

## Deals Module

The Deals module includes:

* Add deal
* Deal value tracking
* Probability tracking
* Expected close date
* Notes
* Visual pipeline board
* Drag-and-drop stage movement

Deal stages:

* Prospecting
* Qualification
* Proposal
* Negotiation
* Closed Won
* Closed Lost

## Calendar Module

The Calendar page was added for meetings and sales schedules.

It supports:

* Meetings
* Sales calls
* Follow-ups
* Proposal reviews
* Deal close dates
* Communication log dates

New calendar entries are saved into the existing `tasks` table, so no new SQL migration was required.

## Import Module

The Import page supports pasted CSV data for project leads.

Current import features:

* Paste CSV
* Preview before saving
* Required project name validation
* Duplicate prevention based on Project Name and Developer
* Import project-based fields

## Reports

Reports currently include:

* Project leads by status
* Project leads by developer
* Project leads by general contractor
* Project leads by mechanical contractor
* Deals by stage
* Sales projection
* Won vs lost deals
* Follow-up completion summary

## GitHub Status

The project has been initialized as a Git repository.

Current branch:

```text
main
```

Initial commit:

```text
Initial Red Camtech CRM setup
```

The project has been pushed to:

```text
https://github.com/marvinnftstar/red-camtech-crm
```

Important:

* `.env.local` is ignored by Git.
* Supabase secret values should never be committed.
* Use small commits for future changes.

## Vercel Status

The project has been deployed to Vercel.

Live URL:

```text
https://red-camtech-crm.vercel.app/login
```

If login shows `Failed to fetch`, check:

1. Vercel environment variables are set.
2. Supabase URL does not include `/rest/v1/`.
3. Vercel was redeployed after adding environment variables.
4. Supabase Auth redirect URLs include the Vercel domain.

## Local Development

Use this command to run locally:

```powershell
cd "C:\Users\Alma Villaluna\OneDrive\Desktop\Red Camtech"
npm.cmd run dev
```

Then open:

```text
http://localhost:3000/login
```

A helper file was also added:

```text
start-dev.cmd
```

Double-clicking `start-dev.cmd` starts the local development server.

Keep the command window open while using the local CRM.

## Current Next Checks

Recommended testing steps:

1. Log in on Vercel.
2. Confirm the dashboard loads.
3. Add one test Project Lead.
4. Add one test Contact.
5. Add one test Company.
6. Add one test Deal with a peso amount.
7. Move a deal across pipeline stages.
8. Add one Calendar schedule.
9. Add one Task.
10. Confirm Reports update.

## Recommended Next Features

Possible next build areas:

* Team management screen
* Admin role management UI
* Better detail pages for each record
* File uploads for proposals and documents
* Real email sending
* SMS/calling integration
* AI lead scoring
* AI proposal or lead summary
* Google Calendar or Outlook sync
* Workspace/company separation for future SaaS clients
* Stripe subscription billing
* Client portal

## Notes For Future Work

The user is a beginner and prefers step-by-step guidance.

When making changes:

* Explain what changed in plain English.
* Run `npm.cmd run build` after code changes.
* Restart or verify the local dev server when needed.
* Keep `.env.local` private.
* Push completed changes to GitHub when requested.
* Remind the user to redeploy Vercel when environment variables or deployed code changes.
