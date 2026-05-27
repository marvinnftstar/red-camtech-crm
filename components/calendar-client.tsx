"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { priorities } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type CalendarItem = {
  id: string;
  title: string;
  date: string;
  type: "Meeting" | "Sales Call" | "Follow-up" | "Proposal Review" | "Deal Close" | "Communication";
  details?: string;
};

const scheduleTypes = ["Meeting", "Sales Call", "Follow-up", "Proposal Review"] as const;

export function CalendarClient({
  initialTasks,
  deals,
  communications
}: {
  initialTasks: Array<Record<string, any>>;
  deals: Array<Record<string, any>>;
  communications: Array<Record<string, any>>;
}) {
  const supabase = createClient() as any;
  const today = new Date();
  const [tasks, setTasks] = useState(initialTasks);
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [form, setForm] = useState({
    type: "Meeting",
    title: "",
    due_date: today.toISOString().slice(0, 10),
    priority: "Medium",
    notes: ""
  });
  const [message, setMessage] = useState("");

  const items = useMemo<CalendarItem[]>(() => {
    const taskItems = tasks
      .filter((task) => task.due_date)
      .map((task) => ({
        id: `task-${task.id}`,
        title: task.title,
        date: task.due_date,
        type: inferTaskType(task.title),
        details: task.notes
      }));

    const dealItems = deals
      .filter((deal) => deal.expected_close_date)
      .map((deal) => ({
        id: `deal-${deal.id}`,
        title: deal.deal_name,
        date: deal.expected_close_date,
        type: "Deal Close" as const,
        details: formatCurrency(Number(deal.deal_value ?? 0))
      }));

    const communicationItems = communications
      .filter((log) => log.date)
      .map((log) => ({
        id: `communication-${log.id}`,
        title: log.summary,
        date: log.date,
        type: "Communication" as const,
        details: log.outcome
      }));

    return [...taskItems, ...dealItems, ...communicationItems].sort((a, b) => a.date.localeCompare(b.date));
  }, [tasks, deals, communications]);

  const monthItems = items.filter((item) => {
    const date = new Date(`${item.date}T00:00:00`);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  const days = getCalendarDays(year, month);
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date(year, month, 1));

  async function addSchedule(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const { data, error } = await supabase
      .from("tasks")
      .insert({
        title: `${form.type}: ${form.title}`,
        due_date: form.due_date,
        priority: form.priority,
        status: "Pending",
        notes: form.notes || null
      })
      .select()
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setTasks((current) => [...current, data]);
    setForm({ ...form, title: "", notes: "" });
    setMessage("Schedule added to the calendar.");
  }

  function changeMonth(direction: number) {
    const nextDate = new Date(year, month + direction, 1);
    setMonth(nextDate.getMonth());
    setYear(nextDate.getFullYear());
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>{monthLabel}</CardTitle>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => changeMonth(-1)}>Previous</Button>
              <Button type="button" variant="outline" onClick={() => changeMonth(1)}>Next</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 rounded-md border bg-slate-50 text-center text-xs font-medium text-muted-foreground">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="border-r p-2 last:border-r-0">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 rounded-b-md border border-t-0 bg-white">
            {days.map((day, index) => {
              const dayItems = day
                ? monthItems.filter((item) => Number(item.date.slice(8, 10)) === day)
                : [];

              return (
                <div key={`${day ?? "blank"}-${index}`} className="min-h-32 border-r border-t p-2 last:border-r-0">
                  {day && <p className="mb-2 text-sm font-medium">{day}</p>}
                  <div className="grid gap-1">
                    {dayItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="rounded-md bg-blue-50 px-2 py-1 text-left text-xs text-blue-900">
                        <p className="font-medium">{item.type}</p>
                        <p className="truncate">{item.title}</p>
                      </div>
                    ))}
                    {dayItems.length > 3 && <p className="text-xs text-muted-foreground">+{dayItems.length - 3} more</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Add Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-3" onSubmit={addSchedule}>
              <div className="grid gap-2">
                <Label>Schedule Type</Label>
                <Select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
                  {scheduleTypes.map((type) => <option key={type}>{type}</option>)}
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
              </div>
              <div className="grid gap-2">
                <Label>Date</Label>
                <Input type="date" value={form.due_date} onChange={(event) => setForm({ ...form, due_date: event.target.value })} required />
              </div>
              <div className="grid gap-2">
                <Label>Priority</Label>
                <Select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                  {priorities.map((priority) => <option key={priority}>{priority}</option>)}
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Notes</Label>
                <Textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
              </div>
              {message && <p className="rounded-md bg-muted p-3 text-sm">{message}</p>}
              <Button type="submit">Add to Calendar</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Schedule</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {items.slice(0, 8).map((item) => (
              <div key={item.id} className="rounded-md border p-3">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.type} - {formatDate(item.date)}</p>
                {item.details && <p className="mt-1 text-xs text-muted-foreground">{item.details}</p>}
              </div>
            ))}
            {!items.length && <p className="text-sm text-muted-foreground">No meetings or sales schedules yet.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const days: Array<number | null> = [];

  for (let index = 0; index < firstDay; index += 1) {
    days.push(null);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    days.push(day);
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

function inferTaskType(title: string): CalendarItem["type"] {
  if (title.startsWith("Meeting:")) return "Meeting";
  if (title.startsWith("Sales Call:")) return "Sales Call";
  if (title.startsWith("Proposal Review:")) return "Proposal Review";
  return "Follow-up";
}
