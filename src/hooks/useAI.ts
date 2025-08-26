"use client";

import { useState, useCallback } from "react";
import {
  aiService,
  type TaskGenerationResponse,
  type StandupResponse,
  type RetrospectiveResponse,
  type SprintPlanningResponse,
  type SmartAssignmentResponse,
} from "@/lib/gemini-helper";

// Generic AI hook
export function useAICall<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCallId, setLastCallId] = useState<string | null>(null);

  const execute = useCallback(
    async (aiCall: () => Promise<T>, callId?: string) => {
      // Prevent duplicate calls with the same ID
      if (callId && callId === lastCallId && loading) {
        console.log("Preventing duplicate AI call:", callId);
        return;
      }

      setLoading(true);
      setError(null);
      if (callId) setLastCallId(callId);

      try {
        const result = await aiCall();
        setData(result);
        return result;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An error occurred";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [loading, lastCallId]
  );

  return { data, loading, error, execute };
}

// Task Generation Hook
export function useTaskGeneration() {
  const { data, loading, error, execute } = useAICall<TaskGenerationResponse>();

  const generateTasks = useCallback(
    async (description: string, context?: any, numTasks: number = 5) => {
      return execute(() =>
        aiService.generateTasks(description, context, numTasks)
      );
    },
    [execute]
  );

  return { data, loading, error, generateTasks };
}

// Standup Generation Hook
export function useStandupGeneration() {
  const { data, loading, error, execute } = useAICall<StandupResponse>();

  const generateStandup = useCallback(
    async (teamMembers: string[], timeRange: string = "24h") => {
      return execute(() => aiService.generateStandup(teamMembers, timeRange));
    },
    [execute]
  );

  return { data, loading, error, generateStandup };
}

// Retrospective Generation Hook
export function useRetrospectiveGeneration() {
  const { data, loading, error, execute } = useAICall<RetrospectiveResponse>();

  const generateRetrospective = useCallback(
    async (sprintData: any, teamFeedback?: string[]) => {
      return execute(() =>
        aiService.generateRetrospective(sprintData, teamFeedback)
      );
    },
    [execute]
  );

  return { data, loading, error, generateRetrospective };
}

// Sprint Planning Hook
export function useSprintPlanning() {
  const { data, loading, error, execute } = useAICall<SprintPlanningResponse>();

  const planSprint = useCallback(
    async (teamCapacity: any[], backlogItems: any[], historicalData?: any) => {
      return execute(() =>
        aiService.planSprint(teamCapacity, backlogItems, historicalData)
      );
    },
    [execute]
  );

  return { data, loading, error, planSprint };
}

// Smart Assignment Hook
export function useSmartAssignment() {
  const { data, loading, error, execute } =
    useAICall<SmartAssignmentResponse>();

  const assignTickets = useCallback(
    async (ticketIds: string[], teamMembers: any[]) => {
      return execute(() =>
        aiService.smartAssignTickets(ticketIds, teamMembers)
      );
    },
    [execute]
  );

  return { data, loading, error, assignTickets };
}

// Velocity Prediction Hook
export function useVelocityPrediction() {
  const { data, loading, error, execute } = useAICall<any>();

  const predictVelocity = useCallback(
    async (teamId: string, sprintCount: number = 5) => {
      return execute(() => aiService.predictVelocity(teamId, sprintCount));
    },
    [execute]
  );

  return { data, loading, error, predictVelocity };
}

// Backlog Query Hook
export function useBacklogQuery() {
  const { data, loading, error, execute } = useAICall<any>();

  const queryBacklog = useCallback(
    async (query: string, tickets: any[]) => {
      return execute(() => aiService.queryBacklog(query, tickets));
    },
    [execute]
  );

  return { data, loading, error, queryBacklog };
}
