import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function ActivityPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("activities").select("*").order("created_at", { ascending: false }).limit(100);
  const activities = (data ?? []) as Array<Record<string, any>>;

  return (
    <>
      <PageHeader title="Activity Logs" description="See recent CRM actions, changes, assignments, proposal updates, notes, and completed tasks." />
      <Card>
        <CardContent className="grid gap-3 p-5">
          {activities.map((activity) => (
            <div key={activity.id} className="rounded-md border p-4">
              <p className="font-medium">{activity.description || activity.action}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {activity.related_type || "CRM"} {activity.related_id ? `- ${activity.related_id}` : ""} - {formatDate(activity.created_at)}
              </p>
            </div>
          ))}
          {!activities.length && <p className="text-sm text-muted-foreground">No activity has been recorded yet.</p>}
        </CardContent>
      </Card>
    </>
  );
}
