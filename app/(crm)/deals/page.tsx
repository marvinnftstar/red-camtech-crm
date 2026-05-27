import { PageHeader } from "@/components/page-header";
import { DealsClient } from "@/components/deals-client";
import { createClient } from "@/lib/supabase/server";

export default async function DealsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("deals").select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageHeader title="Deals" description="Manage opportunities, deal value, probability, expected close dates, and pipeline movement." />
      <DealsClient initialDeals={(data ?? []) as any[]} />
    </>
  );
}
