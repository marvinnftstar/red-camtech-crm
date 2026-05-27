import { CrudModule } from "@/components/crud-module";
import { PageHeader } from "@/components/page-header";
import { moduleConfigs } from "@/lib/module-config";
import { createClient } from "@/lib/supabase/server";

export default async function CommunicationLogsPage() {
  const config = moduleConfigs["communication-logs"];
  const supabase = await createClient();
  const { data } = await supabase.from(config.table as any).select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageHeader title={config.title} description={config.description} />
      <CrudModule table={config.table} titleField={config.titleField} fields={config.fields} initialRows={(data ?? []) as any[]} />
    </>
  );
}
