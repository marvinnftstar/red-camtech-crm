"use client";

import { useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Table, Td, Th } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

export type FieldConfig = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

export function CrudModule({
  table,
  titleField,
  fields,
  initialRows
}: {
  table: string;
  titleField: string;
  fields: FieldConfig[];
  initialRows: Array<Record<string, any>>;
}) {
  const supabase = createClient() as any;
  const empty = Object.fromEntries(fields.map((field) => [field.name, ""]));
  const [rows, setRows] = useState(initialRows);
  const [form, setForm] = useState<Record<string, any>>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(search.toLowerCase()));
  }, [rows, search]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const payload = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value === "" ? null : value]));
    const result = editingId
      ? await supabase.from(table).update(payload).eq("id", editingId).select().single()
      : await supabase.from(table).insert(payload).select().single();

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    setRows((current) => (editingId ? current.map((row) => (row.id === editingId ? result.data : row)) : [result.data, ...current]));
    setForm(empty);
    setEditingId(null);
    setMessage(editingId ? "Record updated." : "Record added.");
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this record?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) {
      setMessage(error.message);
      return;
    }
    setRows((current) => current.filter((row) => row.id !== id));
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <CardContent className="p-5">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search records" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          <div className="overflow-auto rounded-md border">
            <Table>
              <thead>
                <tr>
                  <Th>Name</Th>
                  {fields.slice(1, 4).map((field) => <Th key={field.name}>{field.label}</Th>)}
                  <Th></Th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <Td>
                      <button className="text-left font-medium text-blue-700" onClick={() => { setEditingId(row.id); setForm(row); }}>
                        {row[titleField] || "Untitled"}
                      </button>
                    </Td>
                    {fields.slice(1, 4).map((field) => <Td key={field.name}>{row[field.name] ?? "-"}</Td>)}
                    <Td>
                      <Button type="button" size="sm" variant="ghost" onClick={() => remove(row.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          {!filtered.length && <p className="mt-4 text-sm text-muted-foreground">No records found.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-4 font-semibold">{editingId ? "Edit Record" : "Add Record"}</h2>
          <form className="grid gap-3" onSubmit={save}>
            {fields.map((field) => (
              <div className="grid gap-2" key={field.name}>
                <Label>{field.label}</Label>
                {field.type === "textarea" ? (
                  <Textarea value={form[field.name] ?? ""} required={field.required} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
                ) : field.type === "select" ? (
                  <Select value={form[field.name] ?? ""} required={field.required} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}>
                    <option value="">Select...</option>
                    {field.options?.map((option) => <option key={option}>{option}</option>)}
                  </Select>
                ) : (
                  <Input type={field.type ?? "text"} value={form[field.name] ?? ""} required={field.required} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
                )}
              </div>
            ))}
            {message && <p className="rounded-md bg-muted p-3 text-sm">{message}</p>}
            <div className="flex gap-2">
              <Button type="submit">{editingId ? "Save Changes" : "Add Record"}</Button>
              {editingId && <Button type="button" variant="outline" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</Button>}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
