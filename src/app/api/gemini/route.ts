import { model } from "@/lib/gemini";
import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";

// // Initialize OpenAI client on the server side
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // Server-side environment variable
// });

// Helper function to extract JSON from Gemini response that may contain markdown
function extractJSON(response: string): any {
  try {
    // First try to parse directly
    return JSON.parse(response);
  } catch (error) {
    // If direct parsing fails, try to extract JSON from markdown code blocks
    const jsonMatch = response.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1]);
      } catch (innerError) {
        console.error("Failed to parse extracted JSON:", innerError);
        throw new Error("Invalid JSON in response");
      }
    }

    // Try to find JSON object without markdown
    const objectMatch = response.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      try {
        return JSON.parse(objectMatch[0]);
      } catch (innerError) {
        console.error("Failed to parse found JSON object:", innerError);
        throw new Error("Invalid JSON in response");
      }
    }

    console.error("No valid JSON found in response:", response);
    throw new Error("No valid JSON found in response");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...params } = body;

    let result;

    switch (action) {
      case "generateTasks":
        result = await generateTasks(
          params.description,
          params.context,
          params.numTasks
        );
        break;
      case "generateStandup":
        result = await generateStandup(params.teamMembers, params.timeRange);
        break;
      case "generateRetrospective":
        result = await generateRetrospective(
          params.sprintData,
          params.teamFeedback
        );
        break;
      case "planSprint":
        result = await planSprint(
          params.teamCapacity,
          params.backlogItems,
          params.historicalData
        );
        break;
      case "smartAssignTickets":
        result = await smartAssignTickets(params.ticketIds, params.teamMembers);
        break;
      case "predictVelocity":
        result = await predictVelocity(params.teamId, params.sprintCount);
        break;
      case "queryBacklog":
        result = await queryBacklog(params.query, params.tickets);
        break;
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

// AI Service Functions
async function generateTasks(
  description: string,
  context?: any,
  numTasks: number = 5
) {
  const prompt = `
You are an expert project manager and software engineer. Generate ${numTasks} detailed tasks based on the following description:

Description: ${description}

Context: ${JSON.stringify(context || {})}

For each task, provide:
- A clear, actionable title
- Detailed description with acceptance criteria
- Priority level (low, medium, high, critical)
- Estimated hours (realistic for a skilled developer)
- Relevant tags (e.g., frontend, backend, design, testing)
- Epic name if applicable

Return ONLY a valid JSON object with this exact structure (no markdown, no explanations):
{
  "tasks": [
    {
      "title": "Task title",
      "description": "Detailed description with acceptance criteria",
      "priority": "high",
      "estimated_hours": 8,
      "tags": ["frontend", "react"],
      "epic": "User Authentication"
    }
  ],
  "complexity_analysis": "Analysis of overall complexity",
  "total_estimated_hours": 40,
  "suggested_epic": "Epic name if applicable",
  "confidence_score": 0.85
}
`;

  const completion = await model.generateContent(prompt);

  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function generateStandup(
  teamMembers: string[],
  timeRange: string = "24h"
) {
  const prompt = `
Generate a comprehensive standup summary for the team. Team members: ${teamMembers.join(
    ", "
  )}
Time range: ${timeRange}

Generate a standup summary that includes:
- Overall team progress
- Individual updates for each team member
- Identified blockers
- Team velocity assessment
- Sprint progress percentage
- Actionable recommendations

Return ONLY valid JSON (no markdown):
{
  "summary": "Overall team summary",
  "individual_updates": {
    "Member Name": {
      "yesterday_work": "What they worked on yesterday",
      "today_work": "What they plan to work on today",
      "blockers": ["blocker1", "blocker2"]
    }
  },
  "blockers": ["team blocker 1", "team blocker 2"],
  "team_velocity": 24,
  "sprint_progress": 0.75,
  "recommendations": ["recommendation 1", "recommendation 2"]
}
`;

  const completion = await model.generateContent(prompt);

  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function generateRetrospective(sprintData: any, teamFeedback?: string[]) {
  const prompt = `
Generate a sprint retrospective based on the following data:

Sprint Data: ${JSON.stringify(sprintData)}
Team Feedback: ${JSON.stringify(teamFeedback || [])}

Generate a retrospective that includes:
- What went well
- What could be improved
- Action items
- Team mood assessment
- Velocity trend analysis
- Recommendations
- Next sprint focus areas

Return ONLY valid JSON (no markdown):
{
  "what_went_well": ["item1", "item2"],
  "what_could_improve": ["item1", "item2"],
  "action_items": ["action1", "action2"],
  "team_mood": "positive/neutral/negative",
  "velocity_trend": "increasing/stable/decreasing",
  "recommendations": ["rec1", "rec2"],
  "next_sprint_focus": ["focus1", "focus2"]
}
`;

  const completion = await model.generateContent(prompt);

  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function planSprint(
  teamCapacity: any[],
  backlogItems: any[],
  historicalData?: any
) {
  const prompt = `
Plan a sprint using AI assistance.

Team Capacity: ${JSON.stringify(teamCapacity)}
Backlog Items: ${JSON.stringify(backlogItems)}
Historical Data: ${JSON.stringify(historicalData || {})}

Generate a sprint plan that includes:
- Recommended tickets to include
- Predicted velocity
- Workload distribution
- Risk assessment
- Suggested scope adjustments

Return ONLY valid JSON (no markdown):
{
  "recommended_tickets": ["ticket1", "ticket2"],
  "predicted_velocity": 24,
  "workload_distribution": {
    "member1": 8,
    "member2": 6
  },
  "risk_assessment": {
    "high_risk_items": ["risk1"],
    "potential_blockers": ["blocker1"],
    "mitigation_strategies": ["strategy1"]
  },
  "suggested_scope_adjustments": ["adjustment1"],
  "confidence_score": 0.85
}
`;

  const completion = await model.generateContent(prompt);

  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function smartAssignTickets(ticketIds: string[], teamMembers: any[]) {
  const prompt = `
Assign tickets to team members using AI.

Ticket IDs: ${ticketIds.join(", ")}
Team Members: ${JSON.stringify(teamMembers)}

Generate smart assignments based on:
- Team member skills and experience
- Current workload
- Ticket complexity
- Skill requirements

Return ONLY valid JSON (no markdown):
{
  "assignments": [
    {
      "ticket_id": "ticket1",
      "recommended_assignee": "John Doe",
      "confidence_score": 0.9,
      "reasoning": "John has experience with React and this is a frontend task",
      "alternative_assignees": ["Jane Smith"]
    }
  ],
  "workload_balance": {
    "John Doe": 8,
    "Jane Smith": 6
  },
  "skill_utilization": {
    "React": 0.8,
    "Python": 0.6
  }
}
`;

  const completion = await model.generateContent(prompt);
  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function predictVelocity(teamId: string, sprintCount: number = 5) {
  const prompt = `
Predict team velocity based on historical data.

Team ID: ${teamId}
Sprint Count: ${sprintCount}

Analyze and predict:
- Expected velocity for next ${sprintCount} sprints
- Factors affecting velocity
- Recommendations for improvement
- Confidence level

Return ONLY valid JSON (no markdown):
{
  "predicted_velocity": 24,
  "factors": ["factor1", "factor2"],
  "recommendations": ["rec1", "rec2"],
  "confidence_score": 0.85,
  "trend": "increasing/stable/decreasing"
}
`;

  const completion = await model.generateContent(prompt);

  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}

async function queryBacklog(query: string, tickets: any[]) {
  const prompt = `
Query the backlog using natural language.

Query: ${query}
Available Tickets: ${JSON.stringify(tickets)}

Analyze the query and return relevant tickets with explanations.

Return ONLY valid JSON (no markdown):
{
  "matching_tickets": ["ticket1", "ticket2"],
  "explanation": "Why these tickets match the query",
  "suggestions": ["suggestion1", "suggestion2"],
  "confidence_score": 0.85
}
`;

  const completion = await model.generateContent(prompt);
  const response = completion.response.text();
  if (!response) {
    throw new Error("No response from Gemini");
  }

  return extractJSON(response);
}
