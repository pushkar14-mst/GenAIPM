// Client-side AI service that calls the secure server-side API
// This keeps the OpenAI API key secure on the server

// Types for AI responses
export interface GeneratedTask {
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "critical";
  estimated_hours: number;
  tags: string[];
  epic?: string;
}

export interface TaskGenerationResponse {
  tasks: GeneratedTask[];
  complexity_analysis: string;
  total_estimated_hours: number;
  suggested_epic?: string;
  confidence_score: number;
}

export interface StandupResponse {
  summary: string;
  individual_updates: Record<
    string,
    {
      yesterday_work: string;
      today_work: string;
      blockers: string[];
    }
  >;
  blockers: string[];
  team_velocity: number;
  sprint_progress: number;
  recommendations: string[];
}

export interface RetrospectiveResponse {
  what_went_well: string[];
  what_could_improve: string[];
  action_items: string[];
  team_mood: string;
  velocity_trend: string;
  recommendations: string[];
  next_sprint_focus: string[];
}

export interface SprintPlanningResponse {
  recommended_tickets: string[];
  predicted_velocity: number;
  workload_distribution: Record<string, number>;
  risk_assessment: {
    high_risk_items: string[];
    potential_blockers: string[];
    mitigation_strategies: string[];
  };
  suggested_scope_adjustments: string[];
  confidence_score: number;
}

export interface AssignmentRecommendation {
  ticket_id: string;
  recommended_assignee: string;
  confidence_score: number;
  reasoning: string;
  alternative_assignees: string[];
}

export interface SmartAssignmentResponse {
  assignments: AssignmentRecommendation[];
  workload_balance: Record<string, number>;
  skill_utilization: Record<string, number>;
}

// Helper function to call the secure API
async function callAIApi(action: string, params: any) {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action,
        ...params,
      }),
    });

    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data;
  } catch (error) {
    console.error(`AI API Error (${action}):`, error);
    throw error;
  }
}

// AI Service Functions
export const aiService = {
  // Generate tasks from natural language description
  async generateTasks(
    description: string,
    context?: any,
    numTasks: number = 5
  ): Promise<TaskGenerationResponse> {
    return callAIApi("generateTasks", { description, context, numTasks });
  },

  // Generate standup summary
  async generateStandup(
    teamMembers: string[],
    timeRange: string = "24h"
  ): Promise<StandupResponse> {
    return callAIApi("generateStandup", { teamMembers, timeRange });
  },

  // Generate retrospective
  async generateRetrospective(
    sprintData: any,
    teamFeedback?: string[]
  ): Promise<RetrospectiveResponse> {
    return callAIApi("generateRetrospective", { sprintData, teamFeedback });
  },

  // Plan sprint
  async planSprint(
    teamCapacity: any[],
    backlogItems: any[],
    historicalData?: any
  ): Promise<SprintPlanningResponse> {
    return callAIApi("planSprint", {
      teamCapacity,
      backlogItems,
      historicalData,
    });
  },

  // Smart assign tickets to team members
  async smartAssignTickets(
    ticketIds: string[],
    teamMembers: any[]
  ): Promise<SmartAssignmentResponse> {
    return callAIApi("smartAssignTickets", { ticketIds, teamMembers });
  },

  // Predict team velocity
  async predictVelocity(teamId: string, sprintCount: number = 5): Promise<any> {
    return callAIApi("predictVelocity", { teamId, sprintCount });
  },

  // Query backlog using natural language
  async queryBacklog(query: string, tickets: any[]): Promise<any> {
    return callAIApi("queryBacklog", { query, tickets });
  },
};
