"use client";

import { useState, type DragEvent } from "react";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loading";
import { TaskGenerationModal } from "@/components/task-generation-modal";
import { AddTaskModal } from "@/components/add-task-modal";
import { TaskDetailsModal } from "@/components/task-details-modal";
import { useBacklogQuery, useSmartAssignment } from "@/hooks/useAI";
import {
  useTickets,
  useUpdateTicket,
  useNormalizeTicketStages,
} from "@/hooks/useDatabase";
import { type GeneratedTask } from "@/lib/gemini-helper";

// Columns configuration (Kanban lanes)
const columnConfig = [
  { id: "backlog", title: "Backlog", color: "bg-gray-500", status: "draft" },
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
  { id: "blocker", title: "Blocker", color: "bg-blue-500", status: "active" },
  { id: "done", title: "Done", color: "bg-green-500", status: "completed" },
] as const;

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

export default function BoardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [addTaskInitialStatus, setAddTaskInitialStatus] = useState<
    "draft" | "active" | "completed" | "cancelled" | "archived"
  >("draft");
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [showTaskDetailsModal, setShowTaskDetailsModal] = useState(false);

  const { data: backlogData, queryBacklog } = useBacklogQuery();
  const { data: tickets, refetch: refetchTickets } = useTickets();
  const { updateTicket, loading: updating } = useUpdateTicket();
  const { normalize, loading: normalizing } = useNormalizeTicketStages();
  const {
    data: assignmentData,
    loading: assignmentLoading,
    assignTickets,
  } = useSmartAssignment();

  const totalTasks = tickets?.length || 0;
  const completedTasks =
    tickets?.filter((t) => t.status === "completed").length || 0;
  const inProgressTasks =
    tickets?.filter((t) => t.status === "active").length || 0;
  const totalStoryPoints =
    tickets?.reduce((sum, t) => sum + (t.story_points || 0), 0) || 0;

  const columns = columnConfig.map((config) => ({
    ...config,
    tasks:
      tickets
        ?.filter((ticket) => {
          const labels = (ticket.labels || []) as string[];
          const stageLabel = labels.find((l) => l.startsWith("stage:"));
          const stage = stageLabel?.split(":")[1];

          if (config.id === "backlog") {
            return ticket.status === "draft" || stage === "backlog";
          }
          if (config.id === "in-progress") {
            return (
              stage === "in_progress" || (ticket.status === "active" && !stage)
            );
          }
          if (config.id === "review") {
            return stage === "review";
          }
          if (config.id === "blocker") {
            return stage === "blocker";
          }
          if (config.id === "done") {
            return ticket.status === "completed" || stage === "done";
          }
          return false;
        })
        .map((ticket) => ({
          id: ticket.id,
          title: ticket.title,
          description: ticket.description,
          priority: ticket.priority,
          storyPoints: ticket.story_points || 0,
          assignee: ticket.users?.name || "Unassigned",
          status: ticket.status,
          comments: 0,
          tags: ((ticket.labels || []) as string[]).filter(
            (t) => !t.startsWith("stage:")
          ),
        })) || [],
  }));

  const columnIdToStageLabel: Record<
    (typeof columnConfig)[number]["id"],
    string | null
  > = {
    backlog: "Backlog",
    "in-progress": "In Progress",
    review: "In Review",
    blocker: "Blocker",
    done: "Done",
  };

  const handleTasksGenerated = (tasks: GeneratedTask[]) => {
    setTimeout(() => {
      refetchTickets();
    }, 800);
  };

  const handleTaskClick = (task: any) => {
    setSelectedTask(task);
    setShowTaskDetailsModal(true);
  };

  const handleAddTask = (status: "draft" | "active" | "completed") => {
    setAddTaskInitialStatus(status);
    setShowAddTaskModal(true);
  };

  const handleSearch = () => {
    if (searchQuery.trim() && tickets) {
      queryBacklog(searchQuery, tickets);
    }
  };

  // Drag and drop handlers
  const handleTaskDragStart = (
    e: DragEvent<HTMLDivElement>,
    taskId: string
  ) => {
    e.dataTransfer.setData("text/plain", taskId);
  };
  type ColumnId = (typeof columnConfig)[number]["id"];

  const handleColumnDrop = async (
    e: DragEvent<HTMLDivElement>,
    targetColumn: ColumnId
  ) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (!taskId) return;
    const mapping: Record<
      ColumnId,
      { stage: string | null; status: "draft" | "active" | "completed" }
    > = {
      backlog: { stage: null, status: "draft" },
      "in-progress": { stage: "in_progress", status: "active" },
      review: { stage: "review", status: "active" },
      blocker: { stage: "blocker", status: "active" },
      done: { stage: null, status: "completed" },
    } as const;

    const ticket = tickets?.find((t) => String(t.id) === String(taskId));
    if (!ticket) return;

    const baseLabels = ((ticket.labels as string[]) || []).filter(
      (l) => !l.startsWith("stage:")
    );
    const nextLabels = mapping[targetColumn].stage
      ? [...baseLabels, `stage:${mapping[targetColumn].stage}`]
      : baseLabels;

    // If moving to Done, force completed; if moving to Backlog, force draft;
    // otherwise ensure active. This avoids stale wrong status when dragging
    // between non-status-changing lanes like review/blocker.
    const nextStatus = mapping[targetColumn].status;

    await updateTicket(String(taskId), {
      status: nextStatus,
      labels: nextLabels,
    });
    refetchTickets();
  };

  const handleSmartAssign = () => {
    const ticketIds = columns.flatMap((col) =>
      col.tasks.map((t) => String(t.id))
    );
    const teamMembers = [
      { name: "John Doe", skills: ["React", "TypeScript"], capacity: 40 },
      { name: "Jane Smith", skills: ["Python", "FastAPI"], capacity: 40 },
      { name: "Bob Johnson", skills: ["Design", "Figma"], capacity: 40 },
    ];
    assignTickets(ticketIds, teamMembers);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Board</h1>
            <p className="text-muted-foreground">
              Plan and track work across lanes
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={normalize}
              disabled={normalizing}
            >
              {normalizing ? <Loading size="sm" /> : "Normalize Lanes"}
            </Button>
            <Button
              variant="outline"
              onClick={handleSmartAssign}
              disabled={assignmentLoading}
            >
              {assignmentLoading ? (
                <Loading size="sm" />
              ) : (
                <>
                  <User className="mr-2 h-4 w-4" />
                  Smart Assign
                </>
              )}
            </Button>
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
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline">
                <Tag className="mr-2 h-4 w-4" />
                Labels
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex flex-col rounded-lg border bg-card shadow-sm min-h-[60vh] p-3"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleColumnDrop(e, column.id)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${column.color}`} />
                  <h3 className="font-semibold">{column.title}</h3>
                  <Badge variant="secondary" className="ml-2">
                    {column.tasks.length}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowTaskModal(true)}
                    title="AI Generate Tasks"
                  >
                    <Sparkles className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Tasks */}
              <div className="flex max-h-[80vh] overflow-y-auto">
                <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                  {column.tasks.map((task) => (
                    <Card
                      key={task.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleTaskClick(task)}
                      draggable
                      onDragStart={(e) =>
                        handleTaskDragStart(e, String(task.id))
                      }
                    >
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          {/* Task Header */}
                          <div className="flex items-start justify-between">
                            <h4 className="font-medium text-sm leading-tight">
                              {task.title}
                            </h4>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                            >
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Description */}
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                          </p>

                          {/* Stage + Priority */}
                          <div className="flex items-center space-x-2">
                            {columnIdToStageLabel[column.id] && (
                              <Badge variant="secondary" className="text-xs">
                                {columnIdToStageLabel[column.id]}
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className={`text-xs ${
                                priorityColors[
                                  task.priority as keyof typeof priorityColors
                                ]
                              }`}
                            >
                              {task.priority}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {task.storyPoints} SP
                            </Badge>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1">
                            {task.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className={`text-xs ${
                                  (tagColors as Record<string, string>)[tag] ||
                                  ""
                                }`}
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Footer */}
                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <User className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {task.assignee}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {task.comments > 0 && (
                                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                  <MessageSquare className="h-3 w-3" />
                                  <span>{task.comments}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Add Task Button */}
                  <Button
                    variant="outline"
                    className="w-full h-20 border-dashed border-2 hover:border-solid"
                    onClick={() => handleAddTask(column.status as any)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                  </Button>
                </div>
              </div>
            </div>
          ))}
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

        {/* Modals */}
        <TaskGenerationModal
          isOpen={showTaskModal}
          onClose={() => setShowTaskModal(false)}
          onTasksGenerated={handleTasksGenerated}
        />

        <TaskDetailsModal
          isOpen={showTaskDetailsModal}
          onClose={() => setShowTaskDetailsModal(false)}
          task={selectedTask}
          onTaskUpdated={refetchTickets}
        />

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
                {assignmentData.assignments?.map(
                  (assignment: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">
                          Task {assignment.ticket_id}
                        </p>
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
                  )
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}

// Removed re-export to avoid multiple default exports
