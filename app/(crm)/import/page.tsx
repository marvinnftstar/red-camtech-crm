import { ImportClient } from "@/components/import-client";
import { PageHeader } from "@/components/page-header";

export default function ImportPage() {
  return (
    <>
      <PageHeader title="Import Project Leads" description="Paste CSV data, preview project leads, validate required fields, and skip likely duplicates." />
      <ImportClient />
    </>
  );
}
