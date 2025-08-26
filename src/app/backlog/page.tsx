"use client";

import { useState, useEffect, type DragEvent } from "react";
import {
  Plus,
  Filter,
  Search,
  MoreVertical,
  User,
  Calendar,
  Tag,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loading";
import { TaskGenerationModal } from "@/components/task-generation-modal";
import { AddTaskModal } from "@/components/add-task-modal";
import { TaskDetailsModal } from "@/components/task-details-modal";
import { useBacklogQuery, useSmartAssignment } from "@/hooks/useAI";
import { useTickets, useUpdateTicket, useSprints } from "@/hooks/useDatabase";
import { type GeneratedTask } from "@/lib/gemini-helper";
import type { Ticket } from "@/lib/database";

// Columns configuration
const columnConfig = [
  {
    id: "backlog",
    title: "Backlog",
    color: "bg-gray-500",
    status: "draft",
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "bg-yellow-500",
    status: "active",
  },
  {
    id: "review",
    title: "In Review",
    color: "bg-purple-500",
    status: "active",
  },
  {
    id: "blocker",
    title: "Blocker",
    color: "bg-blue-500",
    status: "active",
  },
  {
    id: "done",
    title: "Done",
    color: "bg-green-500",
    status: "completed",
  },
];

const priorityColors = {
  high: "bg-red-100 text-red-800 border-red-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  low: "bg-green-100 text-green-800 border-green-200",
};

const tagColors = {
  frontend: "bg-blue-100 text-blue-800",
  backend: "bg-purple-100 text-purple-800",
  design: "bg-pink-100 text-pink-800",
  mobile: "bg-indigo-100 text-indigo-800",
  security: "bg-red-100 text-red-800",
  api: "bg-orange-100 text-orange-800",
  database: "bg-teal-100 text-teal-800",
  components: "bg-cyan-100 text-cyan-800",
  setup: "bg-gray-100 text-gray-800",
};

export default function BacklogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [addTaskInitialStatus, setAddTaskInitialStatus] = useState<
    "draft" | "active" | "completed" | "cancelled" | "archived"
  >("draft");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showLabelsModal, setShowLabelsModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [showTaskDetailsModal, setShowTaskDetailsModal] = useState(false);

  const {
    data: backlogData,
    loading: backlogLoading,
    queryBacklog,
  } = useBacklogQuery();
  const {
    data: assignmentData,
    loading: assignmentLoading,
    assignTickets,
  } = useSmartAssignment();

  // Get real tickets from Supabase
  const {
    data: tickets,
    loading: ticketsLoading,
    refetch: refetchTickets,
  } = useTickets();
  const { updateTicket } = useUpdateTicket();

  // Calculate real stats
  const totalTasks = tickets?.length || 0;
  const completedTasks =
    tickets?.filter((t) => t.status === "completed").length || 0;
  const inProgressTasks =
    tickets?.filter((t) => t.status === "active").length || 0;
  const totalStoryPoints =
    tickets?.reduce((sum, t) => sum + (t.story_points || 0), 0) || 0;

  // Remove automatic AI query on component mount to prevent unnecessary API calls
  // AI queries should only be triggered by user actions

  // Generate columns from real data
  const columns = columnConfig.map((config) => ({
    ...config,
    tasks:
      tickets
        ?.filter((ticket) => ticket.status === config.status)
        .map((ticket) => ({
          id: ticket.id,
          title: ticket.title,
          description: ticket.description,
          priority: ticket.priority,
          storyPoints: ticket.story_points || 0,
          assignee: ticket.users?.name || "Unassigned",
          comments: 0, // You can add comments table later
          tags: (ticket.labels || []) as string[],
        })) || [],
  }));

  const handleTasksGenerated = (tasks: GeneratedTask[]) => {
    // Tasks are already saved to Supabase in the modal
    console.log("Generated tasks:", tasks);
    console.log("Current tickets before refresh:", tickets?.length);
    // Force refresh the tickets
    setTimeout(() => {
      console.log("Refreshing tickets...");
      refetchTickets();
    }, 1000); // Small delay to ensure the database write is complete
  };

  const handleSmartAssign = () => {
    const ticketIds = columns.flatMap((col) =>
      col.tasks.map((task) => task.id.toString())
    );
    const teamMembers = [
      { name: "John Doe", skills: ["React", "TypeScript"], capacity: 40 },
      { name: "Jane Smith", skills: ["Python", "FastAPI"], capacity: 40 },
      { name: "Bob Johnson", skills: ["Design", "Figma"], capacity: 40 },
    ];
    assignTickets(ticketIds, teamMembers);
  };

  const handleSearch = () => {
    if (searchQuery.trim() && tickets) {
      queryBacklog(searchQuery, tickets);
    }
  };

  const handleTaskClick = (task: any) => {
    setSelectedTask(task);
    setShowTaskDetailsModal(true);
  };

  const handleAddTask = (status: "draft" | "active" | "completed") => {
    setAddTaskInitialStatus(status);
    setShowAddTaskModal(true);
  };

  const handleFilter = () => {
    setShowFilterModal(true);
  };

  const handleLabels = () => {
    setShowLabelsModal(true);
  };

  // Drag and drop handlers
  const handleRowDragStart = (
    e: DragEvent<HTMLButtonElement>,
    taskId: string
  ) => {
    e.dataTransfer.setData("text/plain", taskId);
  };

  type SectionId = "current" | "backlog" | "completed";
  const handleSectionDrop = async (
    e: DragEvent<HTMLDivElement>,
    section: SectionId
  ) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (!taskId) return;
    try {
      // Compute labels update similar to Board
      const ticket = tickets?.find((t) => String(t.id) === String(taskId));
      if (!ticket) return;
      const baseLabels = ((ticket.labels as string[]) || []).filter(
        (l) => !l.startsWith("stage:")
      );

      let status: "draft" | "active" | "completed" = "draft";
      let labels = baseLabels;
      if (section === "current") {
        status = "active";
        labels = [...baseLabels, "stage:in_progress"];
      } else if (section === "completed") {
        status = "completed";
        labels = baseLabels; // optional: could add stage:done
      } else {
        status = "draft";
      }

      await updateTicket(String(taskId), { status, labels });
      refetchTickets();
    } catch (err) {
      console.error("Failed to move task:", err);
    }
  };

  // Overview sections
  const currentSprintTasks =
    tickets?.filter((t) => t.status === "active") || [];
  const backlogDraft = tickets?.filter((t) => t.status === "draft") || [];
  const completed = tickets?.filter((t) => t.status === "completed") || [];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Backlog</h1>
            <p className="text-muted-foreground">Overview of all work items</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={() => setShowTaskModal(true)}>
              <Sparkles className="mr-2 h-4 w-4" />
              AI Generate Tasks
            </Button>
            <Button onClick={() => handleAddTask("draft")}>
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" onClick={handleSearch}>
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
              <Button variant="outline" onClick={handleFilter}>
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" onClick={handleLabels}>
                <Tag className="mr-2 h-4 w-4" />
                Labels
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Overview Sections */}
        <div className="space-y-6">
          <Section
            title="Current Sprint"
            count={currentSprintTasks.length}
            onDrop={(e) => handleSectionDrop(e, "current")}
          >
            {currentSprintTasks.map((t) => (
              <BacklogRow
                key={String(t.id)}
                ticket={t}
                onClick={() =>
                  handleTaskClick({
                    id: t.id,
                    title: t.title,
                    description: t.description,
                    priority: t.priority,
                    storyPoints: t.story_points || 0,
                    assignee: t.users?.name || "Unassigned",
                    tags: (t.labels || []) as string[],
                    status: t.status,
                  })
                }
                onDragStart={(e) => handleRowDragStart(e, String(t.id))}
              />
            ))}
          </Section>

          <Section
            title="Overall Backlog"
            count={backlogDraft.length}
            onDrop={(e) => handleSectionDrop(e, "backlog")}
          >
            {backlogDraft.map((t) => (
              <BacklogRow
                key={String(t.id)}
                ticket={t}
                onClick={() =>
                  handleTaskClick({
                    id: t.id,
                    title: t.title,
                    description: t.description,
                    priority: t.priority,
                    storyPoints: t.story_points || 0,
                    assignee: t.users?.name || "Unassigned",
                    tags: (t.labels || []) as string[],
                    status: t.status,
                  })
                }
                onDragStart={(e) => handleRowDragStart(e, String(t.id))}
              />
            ))}
          </Section>

          <Section
            title="Completed"
            count={completed.length}
            onDrop={(e) => handleSectionDrop(e, "completed")}
          >
            {completed.map((t) => (
              <BacklogRow
                key={String(t.id)}
                ticket={t}
                onClick={() =>
                  handleTaskClick({
                    id: t.id,
                    title: t.title,
                    description: t.description,
                    priority: t.priority,
                    storyPoints: t.story_points || 0,
                    assignee: t.users?.name || "Unassigned",
                    tags: (t.labels || []) as string[],
                    status: t.status,
                  })
                }
                onDragStart={(e) => handleRowDragStart(e, String(t.id))}
              />
            ))}
          </Section>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Total Tasks</p>
                  <p className="text-2xl font-bold">{totalTasks}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Completed</p>
                  <p className="text-2xl font-bold">{completedTasks}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">In Progress</p>
                  <p className="text-2xl font-bold">{inProgressTasks}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Story Points</p>
                  <p className="text-2xl font-bold">{totalStoryPoints}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Task Generation Modal */}
        <TaskGenerationModal
          isOpen={showTaskModal}
          onClose={() => setShowTaskModal(false)}
          onTasksGenerated={handleTasksGenerated}
        />

        {/* Task Details Modal */}
        <TaskDetailsModal
          isOpen={showTaskDetailsModal}
          onClose={() => setShowTaskDetailsModal(false)}
          task={selectedTask}
          onTaskUpdated={refetchTickets}
        />

        {/* Manual Add Task Modal */}
        <AddTaskModal
          isOpen={showAddTaskModal}
          onClose={() => setShowAddTaskModal(false)}
          onTaskCreated={refetchTickets}
          initialStatus={addTaskInitialStatus}
        />

        {/* Smart Assignment Results */}
        {assignmentData && (
          <Card className="mt-6 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Smart Assignment Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignmentData.assignments?.map((assignment, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">Task {assignment.ticket_id}</p>
                      <p className="text-sm text-muted-foreground">
                        {assignment.reasoning}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {assignment.recommended_assignee}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {Math.round(assignment.confidence_score * 100)}%
                        confidence
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}

function Section({
  title,
  count,
  children,
  onDrop,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
  onDrop?: (e: DragEvent<HTMLDivElement>) => void;
}) {
  return (
    <Card
      onDragOver={(e) => onDrop && e.preventDefault()}
      onDrop={onDrop}
      className="border rounded-lg shadow-sm"
    >
      <CardHeader className="py-4 sticky top-0 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40 z-10">
        <CardTitle className="flex items-center gap-2 text-base">
          <span>{title}</span>
          <Badge variant="secondary">{count}</Badge>
        </CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent className="divide-y p-0">
        {count === 0 ? (
          <div className="p-6 text-sm text-muted-foreground">No items</div>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}

function BacklogRow({
  ticket,
  onClick,
  onDragStart,
}: {
  ticket: Ticket & { users?: { name?: string | null } | null };
  onClick?: () => void;
  onDragStart?: (e: DragEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      className="w-full text-left p-4 hover:bg-accent/60 transition-colors flex items-start gap-3"
      onClick={onClick}
      draggable
      onDragStart={onDragStart}
    >
      <div className="mt-1 h-2 w-2 rounded-full bg-muted-foreground" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-medium truncate">{ticket.title}</span>
          <Badge variant="outline" className="text-xs">
            {ticket.priority}
          </Badge>
          {ticket.story_points ? (
            <Badge variant="outline" className="text-xs">
              {ticket.story_points} SP
            </Badge>
          ) : null}
        </div>
        {ticket.description && (
          <p className="text-xs text-muted-foreground truncate mt-1">
            {ticket.description}
          </p>
        )}
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">
        {ticket.users?.name || "Unassigned"}
      </span>
    </button>
  );
}
