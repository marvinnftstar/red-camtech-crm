import { CalendarClient } from "@/components/calendar-client";
import { PageHeader } from "@/components/page-header";
import { createClient } from "@/lib/supabase/server";

export default async function CalendarPage() {
  const supabase = await createClient();
  const [tasks, deals, communications] = await Promise.all([
    supabase.from("tasks").select("*").order("due_date", { ascending: true }),
    supabase.from("deals").select("*").order("expected_close_date", { ascending: true }),
    supabase.from("communication_logs").select("*").order("date", { ascending: true })
  ]);

  return (
    <>
      <PageHeader
        title="Calendar"
        description="Schedule meetings, sales calls, follow-ups, proposal reviews, and expected deal close dates."
      />
      <CalendarClient
        initialTasks={(tasks.data ?? []) as Array<Record<string, any>>}
        deals={(deals.data ?? []) as Array<Record<string, any>>}
        communications={(communications.data ?? []) as Array<Record<string, any>>}
      />
    </>
  );
}
