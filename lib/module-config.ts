import { companyTypes, dealStages, priorities, proposalStatuses, taskStatuses } from "@/lib/constants";
import type { FieldConfig } from "@/components/crud-module";

export const moduleConfigs: Record<string, { table: string; title: string; description: string; titleField: string; fields: FieldConfig[] }> = {
  contacts: {
    table: "contacts",
    title: "Contacts",
    description: "Manage people, roles, contact details, notes, and related CRM records.",
    titleField: "full_name",
    fields: [
      { name: "full_name", label: "Full Name", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "position", label: "Position / Role" },
      { name: "address", label: "Address" },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  companies: {
    table: "companies",
    title: "Companies",
    description: "Track developers, contractors, consultants, suppliers, clients, and accounts.",
    titleField: "company_name",
    fields: [
      { name: "company_name", label: "Company Name", required: true },
      { name: "industry", label: "Industry" },
      { name: "website", label: "Website" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address" },
      { name: "contact_person", label: "Contact Person" },
      { name: "company_type", label: "Company Type", type: "select", options: companyTypes },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  proposals: {
    table: "proposals",
    title: "Proposals",
    description: "Track proposal numbers, values, dates, status, and assigned team members.",
    titleField: "proposal_number",
    fields: [
      { name: "proposal_number", label: "Proposal Number", required: true },
      { name: "proposal_amount", label: "Proposal Amount", type: "number" },
      { name: "status", label: "Status", type: "select", options: proposalStatuses },
      { name: "date_sent", label: "Date Sent", type: "date" },
      { name: "valid_until", label: "Valid Until", type: "date" },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  tasks: {
    table: "tasks",
    title: "Tasks",
    description: "Manage follow-ups, reminders, assignments, priorities, and completion status.",
    titleField: "title",
    fields: [
      { name: "title", label: "Task Title", required: true },
      { name: "due_date", label: "Due Date", type: "date" },
      { name: "priority", label: "Priority", type: "select", options: priorities },
      { name: "status", label: "Status", type: "select", options: taskStatuses },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  "communication-logs": {
    table: "communication_logs",
    title: "Communication Logs",
    description: "Log calls, emails, meetings, messages, outcomes, and next actions.",
    titleField: "summary",
    fields: [
      { name: "type", label: "Type", type: "select", options: ["Call", "Email", "Meeting", "Message"] },
      { name: "date", label: "Date", type: "date" },
      { name: "summary", label: "Summary", required: true },
      { name: "outcome", label: "Outcome" },
      { name: "next_action", label: "Next Action" }
    ]
  },
  notes: {
    table: "notes",
    title: "Notes",
    description: "Add notes to project leads, contacts, companies, deals, and proposals.",
    titleField: "content",
    fields: [
      { name: "related_type", label: "Related Type", type: "select", options: ["project_lead", "contact", "company", "deal", "proposal"] },
      { name: "related_id", label: "Related Record ID" },
      { name: "content", label: "Content", type: "textarea", required: true }
    ]
  }
};
