import { PageHeader } from "@/components/page-header";
import { ProjectLeadsClient } from "@/components/project-leads-client";
import { createClient } from "@/lib/supabase/server";

export default async function ProjectLeadsPage() {
  const supabase = await createClient();
  const [leads, profiles] = await Promise.all([
    supabase.from("project_leads").select("*").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id, full_name, email, role").order("full_name")
  ]);

  return (
    <>
      <PageHeader title="Project Leads" description="Manage construction-style project opportunities, contractors, bidders, proposals, and follow-ups." />
      <ProjectLeadsClient initialLeads={leads.data ?? []} profiles={profiles.data ?? []} />
    </>
  );
}
