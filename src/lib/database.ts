import { supabase } from "./supabase";
import type { Database } from "./supabase";

type Tables = Database["public"]["Tables"];

// Type aliases for easier use
export type Team = Tables["teams"]["Row"];
export type TeamInsert = Tables["teams"]["Insert"];
export type TeamUpdate = Tables["teams"]["Update"];

export type User = Tables["users"]["Row"];
export type UserInsert = Tables["users"]["Insert"];
export type UserUpdate = Tables["users"]["Update"];

export type Project = Tables["projects"]["Row"];
export type ProjectInsert = Tables["projects"]["Insert"];
export type ProjectUpdate = Tables["projects"]["Update"];

export type Ticket = Tables["tickets"]["Row"];
export type TicketInsert = Tables["tickets"]["Insert"];
export type TicketUpdate = Tables["tickets"]["Update"];

export type Sprint = Tables["sprints"]["Row"];
export type SprintInsert = Tables["sprints"]["Insert"];
export type SprintUpdate = Tables["sprints"]["Update"];

export type Standup = Tables["standups"]["Row"];
export type StandupInsert = Tables["standups"]["Insert"];
export type StandupUpdate = Tables["standups"]["Update"];

export type StandupUpdateEntry = Tables["standup_updates"]["Row"];
export type StandupUpdateInsert = Tables["standup_updates"]["Insert"];

export type Retrospective = Tables["retrospectives"]["Row"];
export type RetrospectiveInsert = Tables["retrospectives"]["Insert"];
export type RetrospectiveUpdate = Tables["retrospectives"]["Update"];

export type ActionItem = Tables["action_items"]["Row"];
export type ActionItemInsert = Tables["action_items"]["Insert"];
export type ActionItemUpdate = Tables["action_items"]["Update"];

// Teams
export const teamsService = {
  async getAll() {
    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from("teams")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(team: TeamInsert) {
    const { data, error } = await supabase
      .from("teams")
      .insert(team)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: TeamUpdate) {
    const { data, error } = await supabase
      .from("teams")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase.from("teams").delete().eq("id", id);

    if (error) throw error;
  },
};

// Users
export const usersService = {
  async getAll() {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(user: UserInsert) {
    const { data, error } = await supabase
      .from("users")
      .insert(user)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: UserUpdate) {
    const { data, error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateStatus(id: string, status: User["status"]) {
    const { data, error } = await supabase
      .from("users")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// Projects
export const projectsService = {
  async getAll() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getByTeamId(teamId: string) {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("team_id", teamId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(project: ProjectInsert) {
    const { data, error } = await supabase
      .from("projects")
      .insert(project)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: ProjectUpdate) {
    const { data, error } = await supabase
      .from("projects")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// Tickets
export const ticketsService = {
  async getAll() {
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getByProjectId(projectId: string) {
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getByStatus(status: Ticket["status"]) {
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .eq("status", status)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(ticket: TicketInsert) {
    const { data, error } = await supabase
      .from("tickets")
      .insert(ticket)
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: TicketUpdate) {
    const { data, error } = await supabase
      .from("tickets")
      .update(updates)
      .eq("id", id)
      .select(
        `
        *,
        projects(name),
        users(name, avatar_url)
      `
      )
      .single();

    if (error) throw error;
    return data;
  },

  async updateStatus(id: string, status: Ticket["status"]) {
    const { data, error } = await supabase
      .from("tickets")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async assignToUser(id: string, assigneeId: string) {
    const { data, error } = await supabase
      .from("tickets")
      .update({ assignee_id: assigneeId })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// Sprints
export const sprintsService = {
  async getAll() {
    const { data, error } = await supabase
      .from("sprints")
      .select(
        `
        *,
        projects(name)
      `
      )
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getByProjectId(projectId: string) {
    const { data, error } = await supabase
      .from("sprints")
      .select(
        `
        *,
        projects(name)
      `
      )
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from("sprints")
      .select(
        `
        *,
        projects(name)
      `
      )
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(sprint: SprintInsert) {
    const { data, error } = await supabase
      .from("sprints")
      .insert(sprint)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: SprintUpdate) {
    const { data, error } = await supabase
      .from("sprints")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async addTicket(sprintId: string, ticketId: string) {
    const { data, error } = await supabase
      .from("sprint_tickets")
      .insert({ sprint_id: sprintId, ticket_id: ticketId })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async removeTicket(sprintId: string, ticketId: string) {
    const { error } = await supabase
      .from("sprint_tickets")
      .delete()
      .eq("sprint_id", sprintId)
      .eq("ticket_id", ticketId);

    if (error) throw error;
  },
};

// Standups
export const standupsService = {
  async getAll() {
    const { data, error } = await supabase
      .from("standups")
      .select(
        `
        *,
        teams(name)
      `
      )
      .order("date", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getByTeamId(teamId: string) {
    const { data, error } = await supabase
      .from("standups")
      .select(
        `
        *,
        teams(name)
      `
      )
      .eq("team_id", teamId)
      .order("date", { ascending: false });

    if (error) throw error;
    return data;
  },

  async create(standup: StandupInsert) {
    const { data, error } = await supabase
      .from("standups")
      .insert(standup)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: StandupUpdate) {
    const { data, error } = await supabase
      .from("standups")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async addUpdate(update: StandupUpdateInsert) {
    const { data, error } = await supabase
      .from("standup_updates")
      .insert(update)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// Retrospectives
export const retrospectivesService = {
  async getAll() {
    const { data, error } = await supabase
      .from("retrospectives")
      .select(
        `
        *,
        sprints(name, title)
      `
      )
      .order("date", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getBySprintId(sprintId: string) {
    const { data, error } = await supabase
      .from("retrospectives")
      .select(
        `
        *,
        sprints(name, title)
      `
      )
      .eq("sprint_id", sprintId)
      .order("date", { ascending: false });

    if (error) throw error;
    return data;
  },

  async create(retrospective: RetrospectiveInsert) {
    const { data, error } = await supabase
      .from("retrospectives")
      .insert(retrospective)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: RetrospectiveUpdate) {
    const { data, error } = await supabase
      .from("retrospectives")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

// Action Items
export const actionItemsService = {
  async getByRetrospectiveId(retrospectiveId: string) {
    const { data, error } = await supabase
      .from("action_items")
      .select(
        `
        *,
        users(name, avatar_url)
      `
      )
      .eq("retrospective_id", retrospectiveId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  async create(actionItem: ActionItemInsert) {
    const { data, error } = await supabase
      .from("action_items")
      .insert(actionItem)
      .select(
        `
        *,
        users(name, avatar_url)
      `
      )
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: ActionItemUpdate) {
    const { data, error } = await supabase
      .from("action_items")
      .update(updates)
      .eq("id", id)
      .select(
        `
        *,
        users(name, avatar_url)
      `
      )
      .single();

    if (error) throw error;
    return data;
  },
};
