"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { leadStatuses } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Table, Td, Th } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

type Lead = {
  id?: string;
  project_name: string;
  developer: string | null;
  general_contractor: string | null;
  project_management: string | null;
  mechanical_consultant: string | null;
  mechanical_contractor: string | null;
  bidders: string[] | null;
  status: string;
  assigned_to: string | null;
  notes: string | null;
  next_follow_up_date: string | null;
  created_at?: string;
  updated_at?: string;
};

type Profile = { id: string; full_name: string | null; email: string; role: string };

const emptyLead: Lead = {
  project_name: "",
  developer: "",
  general_contractor: "",
  project_management: "",
  mechanical_consultant: "",
  mechanical_contractor: "",
  bidders: [],
  status: "New",
  assigned_to: "",
  notes: "",
  next_follow_up_date: ""
};

export function ProjectLeadsClient({ initialLeads, profiles }: { initialLeads: Lead[]; profiles: Profile[] }) {
  const supabase = createClient() as any;
  const [leads, setLeads] = useState(initialLeads);
  const [selected, setSelected] = useState<Lead | null>(initialLeads[0] ?? null);
  const [form, setForm] = useState<Lead>(emptyLead);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const text = [
        lead.project_name,
        lead.developer,
        lead.general_contractor,
        lead.mechanical_contractor,
        lead.bidders?.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(search.toLowerCase()) && (status === "All" || lead.status === status);
    });
  }, [leads, search, status]);

  function startEdit(lead: Lead) {
    setEditingId(lead.id ?? null);
    setForm({ ...lead, bidders: lead.bidders ?? [] });
  }

  async function saveLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const payload = {
      ...form,
      assigned_to: form.assigned_to || null,
      bidders: Array.isArray(form.bidders) ? form.bidders : [],
      next_follow_up_date: form.next_follow_up_date || null
    };
    const result = editingId
      ? await supabase.from("project_leads").update(payload).eq("id", editingId).select().single()
      : await supabase.from("project_leads").insert(payload).select().single();

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    const saved = result.data as Lead;
    setLeads((current) => (editingId ? current.map((lead) => (lead.id === editingId ? saved : lead)) : [saved, ...current]));
    setSelected(saved);
    setForm(emptyLead);
    setEditingId(null);
    setMessage(editingId ? "Project lead updated." : "Project lead added.");
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Delete this project lead?")) return;
    const { error } = await supabase.from("project_leads").delete().eq("id", id);
    if (error) {
      setMessage(error.message);
      return;
    }
    setLeads((current) => current.filter((lead) => lead.id !== id));
    setSelected(null);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <CardContent className="p-5">
          <div className="mb-4 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search by project, developer, contractor, or bidder" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <Select value={status} onChange={(event) => setStatus(event.target.value)} className="md:w-52">
              <option>All</option>
              {leadStatuses.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </div>
          <div className="overflow-auto rounded-md border">
            <Table>
              <thead>
                <tr>
                  <Th>Project</Th>
                  <Th>Status</Th>
                  <Th>Developer</Th>
                  <Th>Mechanical Contractor</Th>
                  <Th>Next Follow-up</Th>
                  <Th></Th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id} className="cursor-pointer hover:bg-slate-50" onClick={() => setSelected(lead)}>
                    <Td>
                      <p className="font-medium">{lead.project_name}</p>
                      <p className="text-xs text-muted-foreground">{lead.general_contractor || "No GC listed"}</p>
                    </Td>
                    <Td><Badge>{lead.status}</Badge></Td>
                    <Td>{lead.developer || "-"}</Td>
                    <Td>{lead.mechanical_contractor || "-"}</Td>
                    <Td>{formatDate(lead.next_follow_up_date)}</Td>
                    <Td>
                      <Button type="button" size="sm" variant="ghost" onClick={(event) => { event.stopPropagation(); if (lead.id) deleteLead(lead.id); }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          {!filtered.length && <p className="mt-4 text-sm text-muted-foreground">No project leads match your filters.</p>}
        </CardContent>
      </Card>

      <div className="grid gap-5">
        <Card>
          <CardContent className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">{editingId ? "Edit Project Lead" : "Add Project Lead"}</h2>
              <Button type="button" size="sm" variant="outline" onClick={() => { setForm(emptyLead); setEditingId(null); }}>
                <Plus className="h-4 w-4" /> New
              </Button>
            </div>
            <form className="grid gap-3" onSubmit={saveLead}>
              <Field label="Project Name" value={form.project_name} onChange={(value) => setForm({ ...form, project_name: value })} required />
              <Field label="Developer" value={form.developer ?? ""} onChange={(value) => setForm({ ...form, developer: value })} />
              <Field label="General Contractor" value={form.general_contractor ?? ""} onChange={(value) => setForm({ ...form, general_contractor: value })} />
              <Field label="Project Management" value={form.project_management ?? ""} onChange={(value) => setForm({ ...form, project_management: value })} />
              <Field label="Mechanical Consultant" value={form.mechanical_consultant ?? ""} onChange={(value) => setForm({ ...form, mechanical_consultant: value })} />
              <Field label="Mechanical Contractor" value={form.mechanical_contractor ?? ""} onChange={(value) => setForm({ ...form, mechanical_contractor: value })} />
              <div className="grid gap-2">
                <Label>Bidders</Label>
                <Input value={(form.bidders ?? []).join(", ")} onChange={(event) => setForm({ ...form, bidders: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} placeholder="Bidder A, Bidder B" />
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <Select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                  {leadStatuses.map((item) => <option key={item}>{item}</option>)}
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Assigned To</Label>
                <Select value={form.assigned_to ?? ""} onChange={(event) => setForm({ ...form, assigned_to: event.target.value })}>
                  <option value="">Unassigned</option>
                  {profiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.full_name || profile.email}</option>)}
                </Select>
              </div>
              <Field label="Next Follow-up Date" type="date" value={form.next_follow_up_date ?? ""} onChange={(value) => setForm({ ...form, next_follow_up_date: value })} />
              <div className="grid gap-2">
                <Label>Notes</Label>
                <Textarea value={form.notes ?? ""} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
              </div>
              {message && <p className="rounded-md bg-muted p-3 text-sm">{message}</p>}
              <Button type="submit">{editingId ? "Save Changes" : "Add Project Lead"}</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h2 className="mb-3 font-semibold">Lead Details</h2>
            {selected ? (
              <div className="grid gap-3 text-sm">
                {[
                  ["Project Name", selected.project_name],
                  ["Developer", selected.developer],
                  ["General Contractor", selected.general_contractor],
                  ["Project Management", selected.project_management],
                  ["Mechanical Consultant", selected.mechanical_consultant],
                  ["Mechanical Contractor", selected.mechanical_contractor],
                  ["Bidders", selected.bidders?.join(", ")],
                  ["Status", selected.status],
                  ["Follow-up schedule", formatDate(selected.next_follow_up_date)],
                  ["Activity history", "Shown in Activity Logs and related record notes."]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md border p-3">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="mt-1 font-medium">{value || "-"}</p>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={() => startEdit(selected)}>Edit Selected Lead</Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Select a project lead to view its full information.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, required, type = "text" }: { label: string; value: string; onChange: (value: string) => void; required?: boolean; type?: string }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Input type={type} value={value} required={required} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}
