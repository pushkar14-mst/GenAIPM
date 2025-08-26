"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import {
  teamsService,
  usersService,
  projectsService,
  ticketsService,
  sprintsService,
  standupsService,
  retrospectivesService,
  actionItemsService,
  type Team,
  type User,
  type Project,
  type Ticket,
  type Sprint,
  type Standup,
  type Retrospective,
  type ActionItem,
} from "@/lib/database";

// Generic hook for database operations
export function useDatabaseQuery<T>(
  queryFn: () => Promise<T[]>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await queryFn();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [queryFn]);

  useEffect(() => {
    fetchData();
  }, dependencies);

  return { data, loading, error, refetch: fetchData };
}

// Teams
export function useTeams() {
  return useDatabaseQuery(() => teamsService.getAll());
}

export function useTeam(id: string) {
  const [data, setData] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchTeam = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await teamsService.getById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [id]);

  return { data, loading, error };
}

// Users
export function useUsers() {
  return useDatabaseQuery(() => usersService.getAll());
}

export function useUser(id: string) {
  const [data, setData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await usersService.getById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  return { data, loading, error };
}

// Projects
export function useProjects() {
  return useDatabaseQuery(() => projectsService.getAll());
}

export function useProjectsByTeam(teamId: string) {
  return useDatabaseQuery(() => projectsService.getByTeamId(teamId), [teamId]);
}

export function useProject(id: string) {
  const [data, setData] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await projectsService.getById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  return { data, loading, error };
}

// Tickets
export function useTickets() {
  return useDatabaseQuery(() => ticketsService.getAll());
}

export function useTicketsByProject(projectId: string) {
  return useDatabaseQuery(
    () => ticketsService.getByProjectId(projectId),
    [projectId]
  );
}

export function useTicketsByStatus(status: Ticket["status"]) {
  return useDatabaseQuery(() => ticketsService.getByStatus(status), [status]);
}

export function useTicket(id: string) {
  const [data, setData] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchTicket = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await ticketsService.getById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  return { data, loading, error };
}

// Sprints
export function useSprints() {
  return useDatabaseQuery(() => sprintsService.getAll());
}

export function useSprintsByProject(projectId: string) {
  return useDatabaseQuery(
    () => sprintsService.getByProjectId(projectId),
    [projectId]
  );
}

export function useSprint(id: string) {
  const [data, setData] = useState<Sprint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchSprint = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await sprintsService.getById(id);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchSprint();
  }, [id]);

  return { data, loading, error };
}

// Standups
export function useStandups() {
  return useDatabaseQuery(() => standupsService.getAll());
}

export function useStandupsByTeam(teamId: string) {
  return useDatabaseQuery(() => standupsService.getByTeamId(teamId), [teamId]);
}

// Retrospectives
export function useRetrospectives() {
  return useDatabaseQuery(() => retrospectivesService.getAll());
}

export function useRetrospectivesBySprint(sprintId: string) {
  return useDatabaseQuery(
    () => retrospectivesService.getBySprintId(sprintId),
    [sprintId]
  );
}

// Action Items
export function useActionItemsByRetrospective(retrospectiveId: string) {
  return useDatabaseQuery(
    () => actionItemsService.getByRetrospectiveId(retrospectiveId),
    [retrospectiveId]
  );
}

// Real-time subscriptions
export function useRealtimeTickets(projectId?: string) {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    let query = supabase
      .channel("tickets")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload) => {
          console.log("Ticket change:", payload);
          // Refresh tickets when changes occur
          if (projectId) {
            ticketsService.getByProjectId(projectId).then(setTickets);
          } else {
            ticketsService.getAll().then(setTickets);
          }
        }
      )
      .subscribe();

    // Initial load
    const loadTickets = async () => {
      if (projectId) {
        const data = await ticketsService.getByProjectId(projectId);
        setTickets(data);
      } else {
        const data = await ticketsService.getAll();
        setTickets(data);
      }
    };
    loadTickets();

    return () => {
      query.unsubscribe();
    };
  }, [projectId]);

  return tickets;
}

export function useRealtimeSprints(projectId?: string) {
  const [sprints, setSprints] = useState<Sprint[]>([]);

  useEffect(() => {
    let query = supabase
      .channel("sprints")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "sprints" },
        (payload) => {
          console.log("Sprint change:", payload);
          // Refresh sprints when changes occur
          if (projectId) {
            sprintsService.getByProjectId(projectId).then(setSprints);
          } else {
            sprintsService.getAll().then(setSprints);
          }
        }
      )
      .subscribe();

    // Initial load
    const loadSprints = async () => {
      if (projectId) {
        const data = await sprintsService.getByProjectId(projectId);
        setSprints(data);
      } else {
        const data = await sprintsService.getAll();
        setSprints(data);
      }
    };
    loadSprints();

    return () => {
      query.unsubscribe();
    };
  }, [projectId]);

  return sprints;
}

// Mutation hooks
export function useCreateTicket() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createTicket = useCallback(async (ticket: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await ticketsService.create(ticket);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { createTicket, loading, error };
}

export function useCreateSprint() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSprint = useCallback(async (sprint: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await sprintsService.create(sprint);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { createSprint, loading, error };
}

export function useUpdateSprint() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSprint = useCallback(async (id: string, updates: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await sprintsService.update(id, updates);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { updateSprint, loading, error };
}

export function useCreateStandup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createStandup = useCallback(async (standup: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await standupsService.create(standup);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { createStandup, loading, error };
}

export function useCreateRetrospective() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createRetrospective = useCallback(async (retrospective: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await retrospectivesService.create(retrospective);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { createRetrospective, loading, error };
}

export function useUpdateTicket() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateTicket = useCallback(async (id: string, updates: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await ticketsService.update(id, updates);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { updateTicket, loading, error };
}

/**
 * Utility to normalize tickets missing a stage label based on their current status.
 * - active without stage -> stage:in_progress
 * - completed -> stage:done
 * - draft -> (no stage)
 */
export function useNormalizeTicketStages() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const normalize = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const all = await ticketsService.getAll();
      for (const t of all) {
        const labels = ((t.labels as string[]) || []).map(String);
        const hasStage = labels.some((l) => l.startsWith("stage:"));
        let nextLabels = labels.filter((l) => !l.startsWith("stage:"));
        let shouldUpdate = false;

        if (!hasStage) {
          if (t.status === "active") {
            nextLabels = [...nextLabels, "stage:in_progress"];
            shouldUpdate = true;
          } else if (t.status === "completed") {
            nextLabels = [...nextLabels, "stage:done"];
            shouldUpdate = true;
          }
        }

        if (shouldUpdate) {
          await ticketsService.update(String(t.id), { labels: nextLabels });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { normalize, loading, error };
}
