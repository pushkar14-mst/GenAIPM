import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      teams: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      team_members: {
        Row: {
          id: string;
          team_id: string;
          user_id: string;
          role: string;
          skills: string[];
          capacity_hours: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          user_id: string;
          role: string;
          skills?: string[];
          capacity_hours: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          team_id?: string;
          user_id?: string;
          role?: string;
          skills?: string[];
          capacity_hours?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          avatar_url: string | null;
          role: string;
          status: "online" | "away" | "offline";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          avatar_url?: string | null;
          role: string;
          status?: "online" | "away" | "offline";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          avatar_url?: string | null;
          role?: string;
          status?: "online" | "away" | "offline";
          created_at?: string;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          team_id: string;
          status: "active" | "completed" | "archived";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          team_id: string;
          status?: "active" | "completed" | "archived";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          team_id?: string;
          status?: "active" | "completed" | "archived";
          created_at?: string;
          updated_at?: string;
        };
      };
      tickets: {
        Row: {
          id: string;
          title: string;
          description: string;
          project_id: string;
          status: "draft" | "active" | "completed" | "cancelled" | "archived";
          priority: "low" | "medium" | "high" | "critical";
          assignee_id: string | null;
          estimated_hours: number | null;
          actual_hours: number | null;
          story_points: number | null;
          labels: string[];
          epic: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          project_id: string;
          status?: "draft" | "active" | "completed" | "cancelled" | "archived";
          priority?: "low" | "medium" | "high" | "critical";
          assignee_id?: string | null;
          estimated_hours?: number | null;
          actual_hours?: number | null;
          story_points?: number | null;
          labels?: string[];
          epic?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          project_id?: string;
          status?: "draft" | "active" | "completed" | "cancelled" | "archived";
          priority?: "low" | "medium" | "high" | "critical";
          assignee_id?: string | null;
          estimated_hours?: number | null;
          actual_hours?: number | null;
          story_points?: number | null;
          labels?: string[];
          epic?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      sprints: {
        Row: {
          id: string;
          name: string;
          title: string;
          project_id: string;
          status: "planning" | "active" | "completed" | "cancelled";
          start_date: string;
          end_date: string;
          velocity: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          title: string;
          project_id: string;
          status?: "planning" | "active" | "completed" | "cancelled";
          start_date: string;
          end_date: string;
          velocity?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          title?: string;
          project_id?: string;
          status?: "planning" | "active" | "completed" | "cancelled";
          start_date?: string;
          end_date?: string;
          velocity?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      sprint_tickets: {
        Row: {
          id: string;
          sprint_id: string;
          ticket_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          sprint_id: string;
          ticket_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          sprint_id?: string;
          ticket_id?: string;
          created_at?: string;
        };
      };
      standups: {
        Row: {
          id: string;
          team_id: string;
          date: string;
          time: string;
          status: "scheduled" | "completed";
          duration: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          date: string;
          time: string;
          status?: "scheduled" | "completed";
          duration?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          team_id?: string;
          date?: string;
          time?: string;
          status?: "scheduled" | "completed";
          duration?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      standup_updates: {
        Row: {
          id: string;
          standup_id: string;
          user_id: string;
          yesterday_work: string;
          today_work: string;
          blockers: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          standup_id: string;
          user_id: string;
          yesterday_work: string;
          today_work: string;
          blockers?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          standup_id?: string;
          user_id?: string;
          yesterday_work?: string;
          today_work?: string;
          blockers?: string | null;
          created_at?: string;
        };
      };
      retrospectives: {
        Row: {
          id: string;
          sprint_id: string;
          date: string;
          status: "scheduled" | "completed";
          what_went_well: string[];
          what_could_improve: string[];
          action_items: string[];
          team_mood: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          sprint_id: string;
          date: string;
          status?: "scheduled" | "completed";
          what_went_well?: string[];
          what_could_improve?: string[];
          action_items?: string[];
          team_mood?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          sprint_id?: string;
          date?: string;
          status?: "scheduled" | "completed";
          what_went_well?: string[];
          what_could_improve?: string[];
          action_items?: string[];
          team_mood?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      action_items: {
        Row: {
          id: string;
          retrospective_id: string;
          description: string;
          assignee_id: string | null;
          due_date: string | null;
          status: "planned" | "in_progress" | "completed";
          priority: "low" | "medium" | "high";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          retrospective_id: string;
          description: string;
          assignee_id?: string | null;
          due_date?: string | null;
          status?: "planned" | "in_progress" | "completed";
          priority?: "low" | "medium" | "high";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          retrospective_id?: string;
          description?: string;
          assignee_id?: string | null;
          due_date?: string | null;
          status?: "planned" | "in_progress" | "completed";
          priority?: "low" | "medium" | "high";
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
