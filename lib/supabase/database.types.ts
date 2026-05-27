export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; email: string; role: "admin" | "manager" | "sales_agent"; avatar_url: string | null; manager_id: string | null; created_at: string; updated_at: string };
        Insert: { id: string; full_name?: string | null; email: string; role?: "admin" | "manager" | "sales_agent"; avatar_url?: string | null; manager_id?: string | null };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      project_leads: {
        Row: { id: string; project_name: string; developer: string | null; general_contractor: string | null; project_management: string | null; mechanical_consultant: string | null; mechanical_contractor: string | null; bidders: string[] | null; status: string; assigned_to: string | null; notes: string | null; created_at: string; updated_at: string; next_follow_up_date: string | null };
        Insert: Partial<Database["public"]["Tables"]["project_leads"]["Row"]> & { project_name: string };
        Update: Partial<Database["public"]["Tables"]["project_leads"]["Row"]>;
      };
      contacts: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      companies: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      deals: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      proposals: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      tasks: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      notes: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      activities: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
      communication_logs: { Row: GenericRow; Insert: GenericInsert; Update: GenericUpdate };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

type GenericRow = Record<string, string | number | null | boolean | Json>;
type GenericInsert = Record<string, string | number | null | boolean | Json | undefined>;
type GenericUpdate = Record<string, string | number | null | boolean | Json | undefined>;
