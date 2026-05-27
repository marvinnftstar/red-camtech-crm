import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createClient();
  const [leads, contacts, companies, deals, proposals, tasks, activities] = await Promise.all([
    supabase.from("project_leads").select("*").order("created_at", { ascending: false }),
    supabase.from("contacts").select("*"),
    supabase.from("companies").select("*"),
    supabase.from("deals").select("*"),
    supabase.from("proposals").select("*"),
    supabase.from("tasks").select("*").order("due_date", { ascending: true }),
    supabase.from("activities").select("*").order("created_at", { ascending: false }).limit(8)
  ]);

  const dealRows = (deals.data ?? []) as Array<Record<string, any>>;
  const leadRows = (leads.data ?? []) as Array<Record<string, any>>;
  const taskRows = (tasks.data ?? []) as Array<Record<string, any>>;
  const proposalRows = (proposals.data ?? []) as Array<Record<string, any>>;
  const totalDealValue = dealRows.reduce((sum, deal) => sum + Number(deal.deal_value ?? 0), 0);
  const wonDeals = dealRows.filter((deal) => deal.stage === "Closed Won").length;
  const lostDeals = dealRows.filter((deal) => deal.stage === "Closed Lost").length;
  const pendingFollowUps = taskRows.filter((task) => task.status !== "Completed").length;
  const proposalNeeded = proposalRows.filter((proposal) => proposal.status === "Needed").length;
  const proposalSent = proposalRows.filter((proposal) => proposal.status === "Sent").length;
  const wonProjects = leadRows.filter((lead) => lead.status === "Won").length;
  const lostProjects = leadRows.filter((lead) => lead.status === "Lost").length;

  const metrics = [
    { label: "Total Leads", value: leadRows.length },
    { label: "Total Contacts", value: contacts.data?.length ?? 0 },
    { label: "Total Companies", value: companies.data?.length ?? 0 },
    { label: "Total Deals", value: dealRows.length },
    { label: "Deal Value", value: formatCurrency(totalDealValue) },
    { label: "Won Deals", value: wonDeals },
    { label: "Lost Deals", value: lostDeals },
    { label: "Pending Follow-ups", value: pendingFollowUps }
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="Live CRM overview for project leads, proposals, deals, tasks, and activity." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-6 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Sales Pipeline Summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won", "Closed Lost"].map((stage) => {
              const stageDeals = dealRows.filter((deal) => deal.stage === stage);
              const value = stageDeals.reduce((sum, deal) => sum + Number(deal.deal_value ?? 0), 0);
              return (
                <div key={stage} className="rounded-md border bg-slate-50 p-4">
                  <p className="font-medium">{stage}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stageDeals.length} deals</p>
                  <p className="mt-1 font-semibold">{formatCurrency(value)}</p>
                </div>
              );
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Project Metrics</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {[
              ["Total Projects", leadRows.length],
              ["Active Project Leads", leadRows.filter((lead) => !["Won", "Lost"].includes(lead.status)).length],
              ["Proposal Needed", proposalNeeded],
              ["Proposal Sent", proposalSent],
              ["Follow-ups Due", pendingFollowUps],
              ["Won Projects", wonProjects],
              ["Lost Projects", lostProjects]
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-md border p-3">
                <span className="text-sm text-muted-foreground">{label}</span>
                <Badge>{value}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {((activities.data ?? []) as Array<Record<string, any>>).map((item) => (
              <div key={item.id} className="rounded-md border p-3">
                <p className="text-sm font-medium">{item.description ?? item.action}</p>
                <p className="text-xs text-muted-foreground">{formatDate(item.created_at)}</p>
              </div>
            ))}
            {!activities.data?.length && <p className="text-sm text-muted-foreground">No activity has been recorded yet.</p>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md bg-blue-50 p-5">
              <p className="text-sm text-blue-800">Weighted projected revenue</p>
              <p className="mt-2 text-3xl font-semibold text-blue-950">
                {formatCurrency(dealRows.reduce((sum, deal) => sum + (Number(deal.deal_value ?? 0) * Number(deal.probability ?? 0)) / 100, 0))}
              </p>
              <p className="mt-3 text-sm text-blue-800">Based on deal value and probability.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
