import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Red Camtech CRM",
  description: "A Salesforce-inspired CRM for project leads, deals, proposals, tasks, and reports."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
