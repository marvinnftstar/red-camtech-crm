"use client";

import { useState } from "react";
import Papa from "papaparse";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Table, Td, Th } from "@/components/ui/table";

type ImportLead = {
  project_name: string;
  developer: string | null;
  general_contractor: string | null;
  project_management: string | null;
  mechanical_consultant: string | null;
  mechanical_contractor: string | null;
  bidders: string[];
  status: string;
  notes: string | null;
};

export function ImportClient() {
  const supabase = createClient() as any;
  const [csv, setCsv] = useState("");
  const [preview, setPreview] = useState<ImportLead[]>([]);
  const [message, setMessage] = useState("");

  function parsePreview() {
    const parsed = Papa.parse<Record<string, string>>(csv, { header: true, skipEmptyLines: true });
    const rows = parsed.data.map((row) => ({
      project_name: row["Project Name"] || row.project_name || "",
      developer: row.Developer || row.developer || null,
      general_contractor: row["General Contractor"] || row.general_contractor || null,
      project_management: row["Project Management"] || row.project_management || null,
      mechanical_consultant: row["Mechanical Consultant"] || row.mechanical_consultant || null,
      mechanical_contractor: row["Mechanical Contractor"] || row.mechanical_contractor || null,
      bidders: (row.Bidders || row.bidders || "").split(",").map((item) => item.trim()).filter(Boolean),
      status: row.Status || row.status || "New",
      notes: row.Notes || row.notes || null
    })).filter((row) => row.project_name);
    setPreview(rows);
    setMessage(`${rows.length} valid rows ready to review.`);
  }

  async function saveRows() {
    const { data: existing } = await supabase.from("project_leads").select("project_name, developer");
    const existingKeys = new Set((existing ?? []).map((lead: any) => `${lead.project_name}|${lead.developer ?? ""}`.toLowerCase()));
    const rowsToSave = preview.filter((lead) => !existingKeys.has(`${lead.project_name}|${lead.developer ?? ""}`.toLowerCase()));
    if (!rowsToSave.length) {
      setMessage("No new rows to save. They look like duplicates.");
      return;
    }
    const { error } = await supabase.from("project_leads").insert(rowsToSave);
    setMessage(error ? error.message : `${rowsToSave.length} project leads imported. ${preview.length - rowsToSave.length} duplicates skipped.`);
    if (!error) {
      setCsv("");
      setPreview([]);
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Paste CSV</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <p className="text-sm text-muted-foreground">Use columns like Project Name, Developer, General Contractor, Mechanical Contractor, Bidders, Status, and Notes.</p>
          <Textarea className="min-h-80 font-mono text-xs" value={csv} onChange={(event) => setCsv(event.target.value)} placeholder="Project Name,Developer,General Contractor..." />
          <Button type="button" onClick={parsePreview}>Preview Import</Button>
          {preview.length > 0 && <Button type="button" variant="outline" onClick={saveRows}>Save Previewed Leads</Button>}
          {message && <p className="rounded-md bg-muted p-3 text-sm">{message}</p>}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Import Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-md border">
            <Table>
              <thead>
                <tr>
                  <Th>Project</Th>
                  <Th>Developer</Th>
                  <Th>General Contractor</Th>
                  <Th>Mechanical Contractor</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {preview.map((lead, index) => (
                  <tr key={`${lead.project_name}-${index}`}>
                    <Td>{lead.project_name}</Td>
                    <Td>{lead.developer}</Td>
                    <Td>{lead.general_contractor}</Td>
                    <Td>{lead.mechanical_contractor}</Td>
                    <Td>{lead.status}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          {!preview.length && <p className="mt-4 text-sm text-muted-foreground">Paste CSV data and click Preview Import.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
