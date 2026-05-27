"use client";

import { useState } from "react";
import { dealStages } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Deal = Record<string, any>;

const emptyDeal = {
  deal_name: "",
  deal_value: "",
  stage: "Prospecting",
  probability: 10,
  expected_close_date: "",
  notes: ""
};

export function DealsClient({ initialDeals }: { initialDeals: Deal[] }) {
  const supabase = createClient() as any;
  const [deals, setDeals] = useState(initialDeals);
  const [form, setForm] = useState<Deal>(emptyDeal);
  const [message, setMessage] = useState("");

  async function saveDeal(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data, error } = await supabase.from("deals").insert({
      ...form,
      deal_value: Number(form.deal_value || 0),
      probability: Number(form.probability || 0),
      expected_close_date: form.expected_close_date || null
    }).select().single();
    if (error) {
      setMessage(error.message);
      return;
    }
    setDeals((current) => [data, ...current]);
    setForm(emptyDeal);
    setMessage("Deal added.");
  }

  async function moveDeal(id: string, stage: string) {
    const { data, error } = await supabase.from("deals").update({ stage }).eq("id", id).select().single();
    if (error) {
      setMessage(error.message);
      return;
    }
    setDeals((current) => current.map((deal) => (deal.id === id ? data : deal)));
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[340px_1fr]">
      <Card>
        <CardContent className="p-5">
          <h2 className="mb-4 font-semibold">Add Deal</h2>
          <form className="grid gap-3" onSubmit={saveDeal}>
            <Field label="Deal Name" value={form.deal_name} onChange={(value) => setForm({ ...form, deal_name: value })} required />
            <Field label="Deal Value" type="number" value={String(form.deal_value)} onChange={(value) => setForm({ ...form, deal_value: value })} />
            <div className="grid gap-2">
              <Label>Stage</Label>
              <Select value={form.stage} onChange={(event) => setForm({ ...form, stage: event.target.value })}>
                {dealStages.map((stage) => <option key={stage}>{stage}</option>)}
              </Select>
            </div>
            <Field label="Probability" type="number" value={String(form.probability)} onChange={(value) => setForm({ ...form, probability: value })} />
            <Field label="Expected Close Date" type="date" value={form.expected_close_date} onChange={(value) => setForm({ ...form, expected_close_date: value })} />
            <div className="grid gap-2">
              <Label>Notes</Label>
              <Textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
            </div>
            {message && <p className="rounded-md bg-muted p-3 text-sm">{message}</p>}
            <Button type="submit">Add Deal</Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-4 overflow-auto md:grid-cols-2 xl:grid-cols-3">
        {dealStages.map((stage) => {
          const stageDeals = deals.filter((deal) => deal.stage === stage);
          return (
            <section
              key={stage}
              className="min-h-80 rounded-lg border bg-white p-3"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => moveDeal(event.dataTransfer.getData("dealId"), stage)}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-semibold">{stage}</h2>
                <span className="text-xs text-muted-foreground">{stageDeals.length}</span>
              </div>
              <div className="grid gap-3">
                {stageDeals.map((deal) => (
                  <article key={deal.id} draggable onDragStart={(event) => event.dataTransfer.setData("dealId", deal.id)} className="cursor-grab rounded-md border bg-slate-50 p-3">
                    <p className="font-medium">{deal.deal_name}</p>
                    <p className="mt-2 text-sm">{formatCurrency(Number(deal.deal_value ?? 0))}</p>
                    <p className="text-xs text-muted-foreground">{deal.probability ?? 0}% probability</p>
                    <p className="text-xs text-muted-foreground">Close: {formatDate(deal.expected_close_date)}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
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
