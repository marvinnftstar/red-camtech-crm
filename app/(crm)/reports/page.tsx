import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

function countBy(rows: Array<Record<string, any>>, key: string) {
  return rows.reduce<Record<string, number>>((acc, row) => {
    const value = row[key] || "Not set";
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

export default async function ReportsPage() {
  const supabase = await createClient();
  const [leads, deals, tasks] = await Promise.all([
    supabase.from("project_leads").select("*"),
    supabase.from("deals").select("*"),
    supabase.from("tasks").select("*")
  ]);
  const leadRows = (leads.data ?? []) as Array<Record<string, any>>;
  const dealRows = (deals.data ?? []) as Array<Record<string, any>>;
  const taskRows = (tasks.data ?? []) as Array<Record<string, any>>;
  const leadStatus = countBy(leadRows, "status");
  const dealStage = countBy(dealRows, "stage");

  return (
    <>
      <PageHeader title="Reports" description="Simple analytics for project leads, proposal needs, deal stages, team follow-ups, and revenue projection." />
      <div className="grid gap-5 xl:grid-cols-3">
        <ReportCard title="Project Leads by Status" items={leadStatus} />
        <ReportCard title="Deals by Stage" items={dealStage} />
        <Card>
          <CardHeader><CardTitle>Sales Projection</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">
              {formatCurrency(dealRows.reduce((sum, deal) => sum + (Number(deal.deal_value ?? 0) * Number(deal.probability ?? 0)) / 100, 0))}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Weighted by deal probability.</p>
          </CardContent>
        </Card>
        <ReportCard title="Project Leads by Developer" items={countBy(leadRows, "developer")} />
        <ReportCard title="Project Leads by General Contractor" items={countBy(leadRows, "general_contractor")} />
        <ReportCard title="Project Leads by Mechanical Contractor" items={countBy(leadRows, "mechanical_contractor")} />
        <Card>
          <CardHeader><CardTitle>Team Follow-up Completion</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{taskRows.filter((task) => task.status === "Completed").length}</p>
            <p className="mt-2 text-sm text-muted-foreground">Completed tasks out of {taskRows.length} total tasks.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Won vs Lost Deals</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <p>Won: {dealRows.filter((deal) => deal.stage === "Closed Won").length}</p>
            <p>Lost: {dealRows.filter((deal) => deal.stage === "Closed Lost").length}</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function ReportCard({ title, items }: { title: string; items: Record<string, number> }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent className="grid gap-2">
        {Object.entries(items).slice(0, 8).map(([label, count]) => (
          <div key={label} className="flex items-center justify-between rounded-md border p-3">
            <span className="text-sm">{label}</span>
            <span className="font-semibold">{count}</span>
          </div>
        ))}
        {!Object.keys(items).length && <p className="text-sm text-muted-foreground">No data yet.</p>}
      </CardContent>
    </Card>
  );
}
