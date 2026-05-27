# AGENTS.md

## Project Overview
- **Project:** Red Camtech CRM - a scalable Salesforce-inspired CRM that manages project leads, contacts, companies, deals, proposals, tasks, follow-ups, activities, and reports.
- **Target user:** Construction businesses, mechanical contractors, developers, general contractors, project management teams, real estate businesses, legal businesses, startups, lead generation agencies, and sales teams.
- **My skill level:** Beginner. Explain steps clearly and avoid unnecessary technical language.
- **Stack:** Next.js, TypeScript, Supabase, PostgreSQL via Supabase, Tailwind CSS, and Shadcn-style UI components.
- **Project brief:** See `READ.md`.
- **Database setup:** See `supabase/schema.sql`.
- **Setup guide:** See `README.md`.

## Commands
- **Install:** `npm.cmd install` on Windows PowerShell, or `npm install` in other terminals
- **Dev:** `npm.cmd run dev` on Windows PowerShell, or `npm run dev` in other terminals
- **Build:** `npm.cmd run build` on Windows PowerShell, or `npm run build` in other terminals
- **Test:** TBD after a test framework is added
- **Lint:** `npm.cmd run lint` on Windows PowerShell, or `npm run lint` in other terminals

## Product Goals
- Build a scalable, flexible, automation-ready CRM for project-based sales and business development.
- Support expansion into construction, real estate, legal services, agencies, sales teams, and startup business workflows.
- Prepare the system for SaaS and website deployment.
- Keep the architecture modular so future AI, communication, and workflow integrations can be added cleanly.

## Required Features
- Dashboard for revenue projection, lead counts, lead status, outreach progress, closed deals, agent performance, follow-ups, pipeline overview, and business metrics.
- Lead management with spreadsheet import, manual entry, editing, tags, notes, activity logs, tasks, reminders, attachments, statuses, search, and filters.
- User management with secure login/logout, role-based permissions, admin management, agent management, desktop support, and mobile support.
- Automation support for follow-ups, workflow triggers, AI outreach, email automation, lead qualification, reminders, notifications, tasks, and future AI agents.
- Integrations for Excel, CSV, Google Sheets, Claude, ChatGPT, email, calling, SMS, Telegram, WhatsApp, Google Calendar, and Outlook where appropriate.

## Important Workflow Rule
- Before major new architecture decisions, ask questions first.
- The initial preferred tech stack is already selected.
- Understand automation workflows before designing them.
- Understand deployment preferences before setting up the app.
- Understand user roles and permissions before implementing access control.
- Understand the outreach and lead pipeline before creating CRM screens or data models.

## Do
- Read existing files before modifying anything.
- Match existing patterns, naming, and style.
- Keep explanations beginner-friendly.
- Explain what each step means when setup or commands are involved.
- Tell the user exactly where to paste code or run commands.
- Recommend the simplest path first.
- Handle errors gracefully; do not hide failures.
- Keep changes small and scoped to what was asked.
- Run dev/build/test commands after changes once those commands exist.
- Ask before making major architecture or coding decisions.

## Don't
- Do not install new dependencies without asking.
- Do not delete or overwrite files without confirming.
- Do not hardcode secrets, API keys, or credentials.
- Do not rewrite working code unless explicitly asked.
- Do not push, deploy, or force-push without permission.
- Do not make changes outside the scope of the request.
- Do not generate the final system without gathering enough project details first.

## When Stuck
- If a task is large, break it into steps and confirm the plan first.
- If an error cannot be fixed in 2 attempts, stop and explain the issue clearly.

## Testing
- Run existing tests after any change when tests exist.
- Add at least one focused test for new features when a test framework exists.
- Never skip or delete tests just to make checks pass.

## Git
- Use small, focused commits with descriptive messages if asked to commit.
- Never force push.

## Response Style
- Always respond with clear and concise messages.
- Use plain English when explaining to the user.
- Avoid long sentences, complex words, or long paragraphs.
