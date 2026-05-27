import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const settings = [
  "Profile details",
  "Team management",
  "Role management",
  "CRM preferences",
  "Status customization preparation",
  "Email, SMS, AI, calendar, Zapier, Make.com, and file upload preparation"
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Prepare team controls, CRM preferences, role management, and future integrations." />
      <div className="grid gap-5 lg:grid-cols-2">
        {settings.map((item) => (
          <Card key={item}>
            <CardHeader><CardTitle>{item}</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Ready for the next configuration step after the Supabase database and team accounts are connected.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
