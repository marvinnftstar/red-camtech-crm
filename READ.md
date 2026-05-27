# Goal

Create a scalable, flexible, and automation-ready CRM software for a Tax Sales Overages business that helps monitor leads, automate workflows, improve lead management, and increase closed deals.

The system should also be adaptable for future expansion into other industries such as:

* Real Estate
* Legal Services
* Startup Businesses

The CRM must be flexible enough to support future automation upgrades, AI integrations, communication systems, and evolving technology trends.

# Confirmed Direction

## Current Build Phase

The CRM is now a functional Next.js and Supabase application.

Current working screens:

* Dashboard
* Leads
* Tasks
* Outreach
* Audit
* Import
* Add Lead
* Pipeline
* Deleted Leads
* Users/Roles
* Settings

Current working backend features:

* Supabase authentication for sign in and sign up
* Remember Me option that saves the user's email on the device
* Password reset flow with a recovery email and `/reset-password` screen
* Saved leads
* Saved contact numbers and email addresses
* Saved relatives and backup contacts
* Saved notes
* Saved call logs
* Saved follow-up tasks and reminders
* Lead editing and status updates
* Admin-only soft delete for leads
* Admin-only deleted lead recovery with full lead reload after restore
* Lead activity/audit log
* Bulk lead selection, assignment, status updates, and admin soft delete
* Advanced lead search, filters, sorting, and saved quick views
* CSV export
* CSV and published Google Sheets CSV import
* Import preview before saving
* Duplicate import protection
* Compact import cleanup report for missing county, phone, email, or relatives
* Supabase reset helper script at `supabase/clear-leads-except-camille.sql`

The app no longer shows sample leads as real CRM data. If Supabase has no leads yet, the app shows an empty state and asks the team to add or import leads.

## Outreach Workflow

The CRM includes:

* Outreach-focused lead statuses
* Email 1 template
* Follow-up email template
* SMS template
* Gmail draft-first outreach workflow
* Compact Outreach tab with Gmail draft actions, AI draft actions, and future CRM API send buttons
* Call lead button
* Notes
* Call logs
* Follow-up reminders

The Gmail draft buttons open pre-filled drafts in Gmail. The user still reviews and sends inside Gmail. If an agent is signed into their own Gmail account in the browser, the draft is sent from that agent's Gmail account.

## UI Direction

The CRM UI has been fully redesigned to match a HubSpot-inspired professional SaaS look.

The previous CSS file had 7,120 lines with 6 overlapping design systems layered on top of each other, causing visual inconsistency. It was replaced with a single clean 1,699-line design system.

Design tokens used across all screens:

* Dark navy sidebar: `#2D3E50`
* Primary orange accent: `#FF7A59` (HubSpot signature color)
* Teal secondary: `#0091AE`
* Page background: `#f5f8fa` light gray
* Surface white: `#ffffff`
* Typography: Inter from Google Fonts

Applied across all screens:

* Unified workspace navigation
* Compact left app rail with dark navy background
* Compact top navigation with orange active tab indicator
* Subtle card shadows and consistent `1px` borders
* Clean metric cards with colored top accent bars
* HubSpot-style table rows with hover states
* Status pills with semantic color coding
* Professional auth login page with gradient background
* Pipeline board with drag-over orange highlight
* Task cards with orange left border accent
* Audit rows with teal left border accent
* All responsive breakpoints at 1280px, 980px, and 700px

No HTML or JavaScript was changed. Only the CSS file was replaced.

## Import, Activity, and Export

The CRM includes:

* Import screen
* Paste CSV import
* Google Sheets published CSV link import
* Import preview before saving leads
* Duplicate detection before saving imported leads
* Phone, email, and relative parsing from mixed spreadsheet cells
* Dedicated County column support
* Compact import cleanup report for incomplete imported data
* Column mapping reference shown above the Google Sheets import box
* CSV export button
* Notes
* Call logs
* Relatives and backup contacts
* Follow-up tasks and reminders
* Per-lead audit preview and dedicated Audit tab showing who made key updates
* Admin-only soft delete and restore workflow
* Supabase cleanup SQL script that can clear test/imported leads while retaining Camille Pioquinto

Future production integrations to decide later:

* Gmail or email service for real sending
* Twilio or another provider for SMS and calling
* Google Sheets API for private Sheet imports
* AI lead qualification and outreach drafting

## Supabase Foundation

The project has:

* Supabase packages installed
* Environment variable template added in `.env.example`
* Supabase browser client helper
* Supabase server client helper
* Middleware for Supabase auth cookie refresh
* Login page at `/login`
* Sign in and sign up form
* Database schema in `supabase/schema.sql`
* Row level security policies

Required deployment environment variables:

* `NEXT_PUBLIC_SUPABASE_URL`
* `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Preferred Technical Direction

Use a beginner-friendly path that is easy to upload to GitHub and deploy on Vercel.

The current app uses Next.js because it is friendly for GitHub and Vercel deployment.

Supabase is currently used for authentication and CRM data storage.

## First User Roles

The CRM should support these roles:

* Admin
* Managers
* Agents

Role-based permissions should be planned before login and access control are built.

## First Lead Pipeline

The first lead pipeline should use these statuses:

* New
* Contacted - Email
* Contacted - Call
* Follow Up - Email
* Follow Up - Call
* Qualified
* Claim Filed
* Lost

The system should make it easy to adjust or add statuses later for other industries.

## First Lead Entry Methods

The first lead entry methods should be:

* Manual entry
* Google Sheets import or connection

Manual lead entry should include:

* Owner's Name
* Address
* County
* State
* Parcel Number
* Contact Numbers, up to 3
* Email Addresses, up to 3
* Relative Name
* Relative Contact Number

The lead detail view should show:

* Address
* Parcel Number
* Contact Numbers
* Email Addresses
* Relative Name
* Relative Contact Number

Excel import can be added later after the first CSV and Google Sheets workflow is stable.

## Deployment Direction

Prepare the project for website deployment, especially Vercel. The app should also be easy to upload and manage in GitHub.

Future plan: connect a dedicated domain after the first deployed version is working.

## Product Reference

Excess Elite CRM is a useful market reference for tax overages and surplus funds CRM features. Publicly visible reference features include lead/database access, skip-traced contact profiles, pipeline management, email and SMS marketing, power dialer support, lead import, and AI-powered lead analysis.

Our CRM should use this only as inspiration. The goal is to create a more flexible system that can also support real estate, legal services, startup sales, and future industry workflows.

# Main Objectives

* Monitor and organize leads efficiently
* Improve lead conversion and closing rates
* Automate repetitive workflows
* Centralize communication and outreach
* Build a future-ready AI-powered CRM platform
* Prepare the system for SaaS and website deployment

# Requirements

## Dashboard

Build a dashboard that displays:

* Revenue projection
* Total number of leads
* Lead status summary
* Outreach progress
* Closed deals
* Agent performance
* Follow-up status
* Pipeline overview
* Other important business metrics

## Lead Management

The CRM must support:

* Importing leads from spreadsheet or Excel files
* Manual lead entry
* Editing and updating lead information
* Lead tagging and categorization
* Notes and activity logs
* Task and reminder system
* File attachment support
* Lead pipeline/status tracking
* Search and filtering system

## User Management

* Multiple users with secure login/logout system
* Role-based permissions
* Admin and agent management
* User-friendly interface
* Responsive design for desktop and mobile

# Automation Features

The system should support:

* Automated follow-ups
* Workflow automation triggers
* AI-generated outreach
* Email automation
* Lead qualification workflows
* Reminder and notification automation
* Task automation
* Future AI agent support

The automation architecture should be modular and flexible for future technology upgrades.

# Integrations & Communication Features

## Spreadsheet & Data Integrations

* Excel import
* CSV import
* Google Sheets integration

## AI Integrations

Support selectable AI integrations such as:

* Claude
* ChatGPT

AI can assist with:

* Email writing
* Lead qualification
* Follow-up suggestions
* Workflow automation
* Conversation summaries
* Smart recommendations

## Email Integration

* Send bulk or individual emails
* AI-generated email drafts
* Email templates
* Follow-up automation
* Email tracking and monitoring

## Calling Functionality

* Click-to-call feature
* Call logging and history
* Call notes
* Future VoIP integration support:

  * Twilio
  * Aircall
  * RingCentral
  * Other providers

## Messaging Integrations

* SMS support
* Telegram integration
* WhatsApp integration (future-ready)
* Internal notifications for agents and admins

## Calendar & Scheduling

* Appointment scheduling
* Follow-up reminders
* Google Calendar integration
* Outlook integration

# Scalability & Flexibility

The system should be designed using modular architecture so it can easily adapt to:

* Real estate CRM workflows
* Legal business/client management workflows
* Startup sales pipelines
* Future AI automation tools
* Future communication APIs
* SaaS platform expansion

The system should prioritize:

* Scalability
* Flexibility
* Automation
* AI-readiness
* Modern technology stack
* Clean and maintainable codebase

# Technical Expectations

* Scalable and modular architecture
* Clean UI/UX design
* Responsive design
* Secure authentication system
* Role-based access management
* Flexible database schema
* API-ready architecture
* Future Vercel deployment compatibility
* SaaS-ready structure for future expansion

# Future Plans

* Deploy this system on our website or Vercel
* Expand the CRM for additional industries
* Add more automation workflows
* Add advanced AI agents and integrations
* Scale the platform into a larger business system

# SaaS Subscription Path

The long-term direction is to offer the CRM to different companies as a subscription product.

Recommended phases:

1. Finish the one-company CRM first.
   * Deploy the current IHS Assets Recovery version.
   * Test login, leads, imports, roles, documents, reminders, and settings.
   * Use this as the working proof before selling access to other companies.
2. Add company/workspace support.
   * Each subscribed company should have its own private workspace.
   * Company A should only see Company A users, leads, notes, documents, imports, and reports.
   * Company B should only see Company B data.
   * Admins, managers, and agents should belong to one company workspace.
3. Add subscription billing.
   * Stripe is the recommended first payment provider.
   * Possible plans: Starter, Growth, and Pro.
   * Plans can limit users, lead count, document storage, automation access, and AI features.
4. Add client company admin controls.
   * Each client company should have an owner/admin.
   * Company admins should invite users, remove users, assign roles, and manage basic company settings.
   * IHS should also have a platform admin view later to manage subscribed companies.
5. Add integrations as paid upgrades.
   * Start with real email sending.
   * Then add SMS/calling.
   * Then add AI lead qualification.
   * Then add calendar reminders and advanced reports.
6. Add a public website and sales funnel.
   * Create public pages for Home, Features, Pricing, Demo Request, Login, and Contact.
   * Keep the CRM app separate from the marketing website.

The safest next technical foundation for SaaS is company/workspace support before billing. Payments should be added only after each company's data is fully separated.

# User Background & Guidance Requirement

I do not have a coding background, so guide me step-by-step in a beginner-friendly way.

When explaining or generating anything:

* Avoid overly technical explanations unless necessary
* Explain what each step means
* Tell me exactly where to paste or run the code
* Ask before making major architectural or coding decisions
* Provide clear setup instructions
* Help troubleshoot errors
* Recommend the simplest path first
* Explain the purpose of each tool, command, file, or technology

The goal is not only to build the CRM, but also to help me understand enough to manage and improve it over time.

# Important Instruction

Before generating code, workflows, database schema, architecture, or implementation details:

* Ask me questions first
* Understand my preferred tech stack
* Understand the automation workflow
* Understand deployment preferences
* Understand future scaling plans
* Understand user roles and permissions
* Understand how the outreach and lead pipeline should work

Do not immediately generate the final system without gathering enough project details first.

# Saved Progress Checkpoint - May 11, 2026

## Current CRM Capabilities

The CRM is now a working Next.js and Supabase application with these active features:

* Secure Supabase sign in and sign up.
* Password recovery through Supabase reset emails.
* Role support for Admin, Manager, and Agent.
* Admin fallback emails include:
  * marvinjames.pioquinto@gmail.com
  * marvin.ihassetsrecovery@gmail.com
* Dashboard with real CRM metrics:
  * Total leads
  * Outreach started
  * Qualified / claim filed leads
  * Projected recovery
  * Expected payout
  * Follow-ups due
  * Pipeline status distribution
  * Top counties
  * Recent CRM activity
  * Real team workload based on assigned leads
  * Reports for revenue by stage, average lead age, follow-up completion, and agent conversion
* Lead management:
  * Add leads manually
  * Import leads from pasted CSV
  * Import leads from published Google Sheets CSV links
  * Search leads
  * Filter leads by status
  * Filter leads by assigned agent
  * Edit lead details
  * Update lead status
  * Assign leads to managers or agents
  * Export leads to CSV
* Lead detail view:
  * Contact numbers
  * Email addresses
  * Relatives / backup contacts
  * Notes
  * Call logs
  * Follow-up tasks and reminders
  * Outreach templates
  * Gmail draft links
  * CRM email/SMS/call API logging
  * AI draft logging
  * Unified outreach timeline
* Follow-up management:
  * Add reminders
  * Mark reminders done
  * Cancel reminders
  * Reopen reminders
  * Dashboard sections for Overdue, Today, and Upcoming reminders
* Users/Roles:
  * Admin can view team members
  * Admin can change user roles
  * Admin can assign Agents to Managers
  * Assigned lead count is shown for each team member
  * Admins can see all leads
  * Managers can see their own leads plus leads assigned to Agents under them
  * Agents can see only leads assigned to them
* Import history:
  * Import batches are saved in Supabase
  * Import page shows recent import source, row count, user, and time
* Document uploads:
  * Documents can be uploaded on each lead
  * Each lead has a missing document checklist
  * Supported document record types:
    * Deed of Sale
    * Court Record
    * Obituary Record
    * Property Details
    * Will
    * Other
  * Supported document statuses:
    * Needed
    * Requested
    * Received
    * Approved
  * Uploaded files save to the private Supabase Storage bucket `lead-documents`
  * Document cards show simple file icons: IMG, PDF, DOC, FILE
  * View button opens a temporary secure file link
  * Document status can be changed after upload
  * Admin users can remove uploaded documents
  * Dashboard reports show missing, received, and approved document counts

## Supabase Setup Completed

The following Supabase setup has been run successfully:

* Manager lead assignment policy
* Lead document table
* Lead document enum types
* Lead document RLS policies
* Private `lead-documents` storage bucket
* Storage upload/read policies
* marvin.ihassetsrecovery@gmail.com can be set to Admin through the `profiles` table
* Manager team visibility update was run successfully in Supabase SQL Editor
* Manager team visibility update script is saved at `supabase/manager-team-update.sql`

## Latest Completed Work

The document workflow has been completed:

* Fixed the document upload form reset error.
* Added the missing document checklist per lead.
* Added dashboard/report counts for missing, received, and approved documents.
* Added document status editing after upload.
* Added document removal for Admin users.
* Added deployment guidance in the Settings screen.

The Manager and Agent permission update has been completed:

* Added Manager-to-Agent team assignment support.
* Added Option C lead visibility:
  * Admin sees all leads.
  * Manager sees their own leads and leads assigned to Agents under them.
  * Agent sees only their assigned leads.
* Added an existing-database SQL update script for Supabase.
* Ran the manager team visibility SQL update successfully in Supabase.
* Started the local CRM server and confirmed `http://localhost:3000` responds successfully.

The pre-deployment UI polish update has been completed:

* Tightened dashboard spacing and report layout.
* Replaced dashboard metric abbreviations with readable metric labels.
* Improved lead detail side panel spacing, action layout, and mobile stacking.
* Polished pipeline card spacing, stage headers, priority colors, and board scrolling.
* Centered and narrowed the import form area for easier reading.
* Removed the role permission explanation cards from Users/Roles while keeping the actual team management controls.
* Added a Settings integration roadmap showing APIs that can be connected later.
* Improved tablet and mobile responsiveness for navigation, dashboard cards, leads, documents, and pipeline.
* Added cleaner empty states for no leads, no selected lead, reports, pipeline columns, documents, and activity sections.
* Made buttons and links more consistent with shared sizing, spacing, disabled states, and small visual icons.
* Removed dashboard metric label badges and the empty lead detail `LD` badge for a cleaner startup CRM view.
* Improved lead action button spacing so email, Gmail, SMS, call, and AI draft button text is easier to read.
* Simplified the Settings integration area into a client-friendly roadmap with status labels and next steps.
* Clarified that real API keys should be handled securely during setup, not entered by daily CRM users in Settings.
* Replaced the crowded Settings deployment checklist with a cleaner admin setup reference grid.
* Added browser security headers through the Next.js proxy:
  * Clickjacking protection
  * Content type sniffing protection
  * Safer referrer behavior
  * Browser permission restrictions
  * Production HTTPS strict transport security
* Added an admin-only system health endpoint at `/api/system/health`.
* Added a Settings diagnostics card that links admins to the system health check.
* Added the SaaS subscription path to this project brief.
* Added a password reset flow:
  * Login page can send a reset email.
  * Reset links send users to `/reset-password`.
  * Users can set a new password after opening the Supabase recovery link.

The latest local CRM update has been completed:

* Added Remember Me on login. It saves only the email address, not the password.
* Removed the login screen `Open CRM` button.
* Improved CSV parsing for:
  * Multiple phone numbers in one contact cell
  * Emails found inside Other Details
  * Relative names and relative phone numbers
  * Dedicated County column imports
* Added import preview before saving leads.
* Added duplicate import protection using Parcel Number or Owner Name + Address + County.
* Added an import cleanup report for leads missing county, phone, email, or relatives.
* Added admin-only soft delete for leads.
* Added admin-only Deleted Leads recovery view.
* Added lead activity/audit logs for edits, notes, calls, tasks, documents, assignments, deletes, and restores.
* Added bulk lead actions:
  * Select visible leads
  * Assign selected leads
  * Update selected lead status
  * Admin soft-delete selected leads
* Cleaned up the dashboard metric cards so large revenue numbers fit better.
* Cleaned up top navigation, user initials, lead list rows, import cards, and scrollbars.
* Added `supabase/soft-delete-audit-update.sql` for existing Supabase databases.
* Ran `supabase/soft-delete-audit-update.sql` successfully in Supabase SQL Editor.

## Build Status

The latest local production build passed after the import, audit, soft delete, recovery, bulk actions, cleanup report, and UI polish updates:

```bash
npm.cmd run build
```

The CRM has been deployed to Vercel before from the GitHub `main` branch.

Important current status:

* The newest local updates have not been committed or pushed yet.
* GitHub and Vercel do not have the latest local CRM updates until the next push.
* Keep testing locally at `http://localhost:3000` before pushing.

Live deployment:

* `https://ihs-assets-recovery-crm.vercel.app`

GitHub repository:

* `https://github.com/marvinnftstar/ihs-assets-recovery-crm`

Supabase Auth redirect URLs added:

* `https://ihs-assets-recovery-crm.vercel.app`
* `https://ihs-assets-recovery-crm.vercel.app/reset-password`

Password reset has been tested and is working.

## Current Next Steps

Recommended next tasks before the next GitHub/Vercel push:

1. Test the local CRM at `http://localhost:3000`.
2. Confirm these latest local features:
   * Import preview
   * Duplicate import skipping
   * Import cleanup report
   * Admin soft delete
   * Deleted Leads restore
   * Bulk lead actions
   * Lead audit report
3. Test one full local workflow:
   * Sign in
   * Add a test lead
   * Import a small CSV test batch
   * Add a note
   * Add a follow-up task
   * Upload and view a test document
   * Assign the lead to a user
   * Soft-delete and restore a test lead
   * Export CSV
4. When ready, commit and push the latest local changes to GitHub `main`.
5. Vercel should redeploy automatically after the push.
6. After deployment, collect boss feedback on:
   * Dashboard metrics
   * Lead detail layout
   * Import workflow
   * Pipeline board
   * Deleted lead recovery
   * Bulk actions
   * Team management
   * Settings and diagnostics
7. After review, decide the next feature area:
   * Company/workspace support for SaaS clients
   * Real email sending
   * SMS/calling integration
   * AI lead qualification
   * Calendar reminders
   * Dedicated domain connection

## Tomorrow's Starting Point

Start here in the next work session:

1. Open the local CRM:
   * `http://localhost:3000`
2. Verify the HubSpot UI looks correct across all tabs:
   * Dashboard metrics and sidebar
   * Leads table and lead detail panel
   * Pipeline board
   * Tasks, Outreach, Audit, Import screens
3. Keep `.env.local` private and do not share the local anon key file.
4. For local development, use:
   * `npm run dev`
   * `http://localhost:3000`
5. All new work must start from a feature branch, not `main` directly:
   ```
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```
6. Push the feature branch and open a Pull Request to `main` on GitHub.
7. Vercel will redeploy automatically after the PR is merged to `main`.

# Saved Progress Checkpoint - May 25, 2026

## Changes Made This Session

### HubSpot-Inspired UI Polish

The entire CSS file was rewritten from scratch.

Before: `app/globals.css` had 7,120 lines with 6 conflicting design systems layered on top of each other. Each past redesign was appended to the file instead of replacing it, causing massive visual inconsistency.

After: `app/globals.css` is now 1,699 lines — a single clean HubSpot-inspired design system.

Key design decisions:

* Single `:root` block with `--hs-*` CSS custom properties for all colors, shadows, and border radius values
* Inter font from Google Fonts replaces the old mixed font stack
* Dark navy sidebar `#2D3E50` with white text and subtle hover states
* Orange `#FF7A59` as the primary accent on buttons, active tabs, and metric card tops
* Teal `#0091AE` for secondary actions and audit accents
* `#f5f8fa` light gray page background instead of plain white
* All class names kept exactly the same — no HTML or JavaScript was changed
* Status pill semantic colors preserved: New=gray, Contacted=purple, Follow-Up=amber, Qualified/Claim Filed=green, Lost=red

Commit pushed to GitHub: `743851b` — "Polish UI to HubSpot-inspired design system"

### Branch Protection and PR Workflow

A proper Git branch workflow has been set up:

* `develop` branch created and pushed to GitHub
* `main` branch is now protected on GitHub with a ruleset:
  * Enforcement: Active
  * Target: default branch (`main`)
  * Rule: Require a pull request before merging
  * Required approvals: 0 (you can merge your own PRs)
* Direct pushes to `main` are now blocked

New workflow going forward:

1. All new work starts from `develop` or a `feature/*` branch
2. Changes are pushed as a feature branch
3. A Pull Request is opened from the feature branch to `main`
4. After merging, Vercel deploys automatically

## Current Next Steps

Recommended next tasks:

1. Open `http://localhost:3000` and review the new HubSpot UI across all tabs
2. Report any screens that look off so the CSS can be adjusted
3. Decide the next feature to work on:
   * Wire up Resend for real email sending (code is ready, needs API key in `.env.local`)
   * Wire up Twilio for SMS and calling (code is ready, needs API keys)
   * Wire up AI drafts using OpenAI or Claude (code is ready, needs API key)
   * Company/workspace support for future SaaS clients
   * Dedicated domain connection

## Live Links

* Live CRM: `https://ihs-assets-recovery-crm.vercel.app`
* GitHub: `https://github.com/marvinnftstar/ihs-assets-recovery-crm`
