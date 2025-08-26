"use client";

import { useState } from "react";
import {
  Plus,
  Calendar,
  Users,
  Target,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  MoreVertical,
  Play,
  Pause,
  Square,
  X,
  Sparkles,
  Edit,
  Trash2,
  Save,
  Loader2,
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
import { Textarea } from "@/components/ui/textarea";
import { Loading } from "@/components/ui/loading";
import { useSprintPlanning } from "@/hooks/useAI";
import {
  useCreateSprint,
  useUpdateSprint,
  useProjects,
  useSprints,
} from "@/hooks/useDatabase";

// Mock data
const sprints = [
  {
    id: 1,
    name: "Sprint 15",
    title: "User Authentication & Authorization",
    status: "active",
    startDate: "2024-01-01",
    endDate: "2024-01-15",
    progress: 68,
    totalTasks: 20,
    completedTasks: 14,
    teamMembers: ["Sarah Chen", "Mike Johnson", "Alex Rodriguez"],
    velocity: 24,
    burndown: [24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2, 0, 0, 0],
  },
  {
    id: 2,
    name: "Sprint 16",
    title: "Mobile App Development",
    status: "planning",
    startDate: "2024-01-16",
    endDate: "2024-01-30",
    progress: 0,
    totalTasks: 18,
    completedTasks: 0,
    teamMembers: ["Emma Wilson", "David Kim", "Lisa Park"],
    velocity: 22,
    burndown: [22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22],
  },
  {
    id: 3,
    name: "Sprint 14",
    title: "API Development & Testing",
    status: "completed",
    startDate: "2023-12-15",
    endDate: "2023-12-31",
    progress: 100,
    totalTasks: 15,
    completedTasks: 15,
    teamMembers: ["John Doe", "Sarah Chen", "Mike Johnson"],
    velocity: 26,
    burndown: [26, 24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2, 0, 0],
  },
];

const statusConfig = {
  active: {
    color: "bg-green-500",
    text: "Active",
    icon: Play,
    variant: "default" as const,
  },
  planning: {
    color: "bg-blue-500",
    text: "Planning",
    icon: Clock,
    variant: "secondary" as const,
  },
  completed: {
    color: "bg-gray-500",
    text: "Completed",
    icon: CheckCircle,
    variant: "outline" as const,
  },
};

export default function SprintsPage() {
  const [selectedSprint, setSelectedSprint] = useState(sprints[0]);
  const [showNewSprintModal, setShowNewSprintModal] = useState(false);
  const [showEditSprintModal, setShowEditSprintModal] = useState(false);
  const [showPlanningModal, setShowPlanningModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showManageTeamModal, setShowManageTeamModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);

  // Form states
  const [newSprint, setNewSprint] = useState({
    name: "",
    title: "",
    startDate: "",
    endDate: "",
    teamMembers: [] as string[],
    velocity: 0,
  });

  // AI and Database hooks
  const { data, loading: sprintsLoading, error: sprintsError } = useSprints();
  const {
    planSprint,
    loading: planningLoading,
    error: planningError,
  } = useSprintPlanning();

  const {
    createSprint,
    loading: createLoading,
    error: createError,
  } = useCreateSprint();
  const {
    updateSprint,
    loading: updateLoading,
    error: updateError,
  } = useUpdateSprint();
  const { data: projects } = useProjects();

  // Event handlers
  const handleNewSprint = () => {
    setShowNewSprintModal(true);
  };

  const handleCreateSprint = async () => {
    if (
      !newSprint.name ||
      !newSprint.title ||
      !newSprint.startDate ||
      !newSprint.endDate
    ) {
      alert("Please fill in all required fields");
      return;
    }

    // Get the first available project or show error if none exist
    const defaultProjectId = projects?.[0]?.id;
    if (!defaultProjectId) {
      alert("No projects available. Please create a project first.");
      return;
    }

    try {
      await createSprint({
        id: crypto.randomUUID(),
        name: newSprint.name,
        title: newSprint.title,
        start_date: newSprint.startDate,
        end_date: newSprint.endDate,
        velocity: newSprint.velocity,
        status: "planning",
        project_id: String(defaultProjectId),
      });
      setShowNewSprintModal(false);
      setNewSprint({
        name: "",
        title: "",
        startDate: "",
        endDate: "",
        teamMembers: [],
        velocity: 0,
      });
      // Refresh sprints list
    } catch (err) {
      console.error("Failed to create sprint:", err);
    }
  };

  const handleStartSprint = async () => {
    try {
      await updateSprint(selectedSprint.id.toString(), { status: "active" });
      // Update local state
      setSelectedSprint({ ...selectedSprint, status: "active" });
    } catch (err) {
      console.error("Failed to start sprint:", err);
    }
  };

  const handlePauseSprint = async () => {
    try {
      await updateSprint(selectedSprint.id.toString(), { status: "paused" });
      // Update local state
      setSelectedSprint({ ...selectedSprint, status: "paused" });
    } catch (err) {
      console.error("Failed to pause sprint:", err);
    }
  };

  const handleCompleteSprint = async () => {
    try {
      await updateSprint(selectedSprint.id.toString(), { status: "completed" });
      // Update local state
      setSelectedSprint({ ...selectedSprint, status: "completed" });
    } catch (err) {
      console.error("Failed to complete sprint:", err);
    }
  };

  const handleSprintPlanning = () => {
    setShowPlanningModal(true);
  };

  const handleViewReports = () => {
    setShowReportsModal(true);
  };

  const handleAddTaskToSprint = () => {
    setShowAddTaskModal(true);
  };

  const handleManageTeam = () => {
    setShowManageTeamModal(true);
  };

  const handleScheduleDemo = () => {
    setShowDemoModal(true);
  };

  const handleEditSprint = () => {
    setShowEditSprintModal(true);
  };

  const handleDeleteSprint = async () => {
    if (confirm("Are you sure you want to delete this sprint?")) {
      try {
        // Add delete functionality
        console.log("Deleting sprint:", selectedSprint.id);
      } catch (err) {
        console.error("Failed to delete sprint:", err);
      }
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sprints</h1>
            <p className="text-muted-foreground">
              Plan and track your development sprints
            </p>
          </div>
          <Button onClick={handleNewSprint}>
            <Plus className="mr-2 h-4 w-4" />
            New Sprint
          </Button>
        </div>

        {/* Sprint Overview Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {sprints.map((sprint) => (
            <Card
              key={sprint.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedSprint.id === sprint.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedSprint(sprint)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{sprint.name}</CardTitle>
                  <Badge
                    variant={
                      statusConfig[sprint.status as keyof typeof statusConfig]
                        .variant
                    }
                  >
                    {
                      statusConfig[sprint.status as keyof typeof statusConfig]
                        .text
                    }
                  </Badge>
                </div>
                <CardDescription className="text-sm">
                  {sprint.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>{sprint.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${sprint.progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Tasks</p>
                    <p className="font-semibold">
                      {sprint.completedTasks}/{sprint.totalTasks}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Velocity</p>
                    <p className="font-semibold">{sprint.velocity} SP</p>
                  </div>
                </div>

                {/* Team Members */}
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {sprint.teamMembers.length} members
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Sprint Details */}
        {selectedSprint && (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Sprint Details */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">
                      {selectedSprint.name}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {selectedSprint.title}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        statusConfig[
                          selectedSprint.status as keyof typeof statusConfig
                        ].variant
                      }
                    >
                      {
                        statusConfig[
                          selectedSprint.status as keyof typeof statusConfig
                        ].text
                      }
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleEditSprint}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleDeleteSprint}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sprint Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Start Date</p>
                    <p className="font-medium">
                      {new Date(selectedSprint.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">End Date</p>
                    <p className="font-medium">
                      {new Date(selectedSprint.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium">14 days</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Velocity</p>
                    <p className="font-medium">{selectedSprint.velocity} SP</p>
                  </div>
                </div>

                {/* Burndown Chart */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">Burndown Chart</h4>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                      <span>Story Points</span>
                    </div>
                  </div>
                  <div className="h-32 bg-muted/50 rounded-lg p-4">
                    <div className="h-full flex items-end space-x-1">
                      {selectedSprint.burndown.map((point, index) => (
                        <div
                          key={index}
                          className="flex-1 bg-primary rounded-t"
                          style={{
                            height: `${
                              (point / Math.max(...selectedSprint.burndown)) *
                              100
                            }%`,
                            minHeight: "2px",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Team Members */}
                <div className="space-y-3">
                  <h4 className="font-semibold">Team Members</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSprint.teamMembers.map((member) => (
                      <div
                        key={member}
                        className="flex items-center space-x-2 px-3 py-1 bg-muted rounded-full"
                      >
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white font-medium">
                            {member
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <span className="text-sm">{member}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sprint Actions & Stats */}
            <div className="space-y-6">
              {/* Sprint Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Sprint Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedSprint.status === "planning" && (
                    <Button className="w-full" onClick={handleStartSprint}>
                      <Play className="mr-2 h-4 w-4" />
                      Start Sprint
                    </Button>
                  )}
                  {selectedSprint.status === "active" && (
                    <>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handlePauseSprint}
                      >
                        <Pause className="mr-2 h-4 w-4" />
                        Pause Sprint
                      </Button>
                      <Button className="w-full" onClick={handleCompleteSprint}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Complete Sprint
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleSprintPlanning}
                  >
                    <Target className="mr-2 h-4 w-4" />
                    Sprint Planning
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleViewReports}
                  >
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Reports
                  </Button>
                </CardContent>
              </Card>

              {/* Sprint Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Sprint Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tasks Completed</span>
                    <span className="font-semibold">
                      {selectedSprint.completedTasks}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tasks Remaining</span>
                    <span className="font-semibold">
                      {selectedSprint.totalTasks -
                        selectedSprint.completedTasks}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Completion Rate</span>
                    <span className="font-semibold">
                      {Math.round(
                        (selectedSprint.completedTasks /
                          selectedSprint.totalTasks) *
                          100
                      )}
                      %
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Days Remaining</span>
                    <span className="font-semibold">
                      {Math.max(
                        0,
                        Math.ceil(
                          (new Date(selectedSprint.endDate).getTime() -
                            new Date().getTime()) /
                            (1000 * 60 * 60 * 24)
                        )
                      )}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleAddTaskToSprint}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task to Sprint
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleManageTeam}
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Manage Team
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleScheduleDemo}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Demo
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* New Sprint Modal */}
        {showNewSprintModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Create New Sprint</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowNewSprintModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Sprint Name
                  </label>
                  <Input
                    placeholder="Sprint 17"
                    value={newSprint.name}
                    onChange={(e) =>
                      setNewSprint({ ...newSprint, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Sprint Title
                  </label>
                  <Input
                    placeholder="Feature Development"
                    value={newSprint.title}
                    onChange={(e) =>
                      setNewSprint({ ...newSprint, title: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Start Date
                    </label>
                    <Input
                      type="date"
                      value={newSprint.startDate}
                      onChange={(e) =>
                        setNewSprint({
                          ...newSprint,
                          startDate: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      End Date
                    </label>
                    <Input
                      type="date"
                      value={newSprint.endDate}
                      onChange={(e) =>
                        setNewSprint({ ...newSprint, endDate: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Expected Velocity
                  </label>
                  <Input
                    type="number"
                    placeholder="24"
                    value={newSprint.velocity}
                    onChange={(e) =>
                      setNewSprint({
                        ...newSprint,
                        velocity: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div className="flex items-center space-x-2 pt-4">
                  <Button
                    onClick={handleCreateSprint}
                    disabled={createLoading}
                    className="flex-1"
                  >
                    {createLoading ? (
                      <Loading size="sm" />
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Create Sprint
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowNewSprintModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sprint Planning Modal */}
        {showPlanningModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">AI Sprint Planning</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPlanningModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">
                    AI-Powered Sprint Planning
                  </span>
                </div>
                <p className="text-muted-foreground mb-6">
                  Let AI help you plan your sprint by analyzing team capacity,
                  backlog items, and historical data.
                </p>
                <Button
                  onClick={() => planSprint([], [], {})}
                  disabled={planningLoading}
                  className="w-full"
                >
                  {planningLoading ? (
                    <Loading size="sm" />
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Sprint Plan
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Reports Modal */}
        {showReportsModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Sprint Reports</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowReportsModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Velocity Report</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-blue-600">
                        {selectedSprint.velocity}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Story Points
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Completion Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600">
                        {selectedSprint.progress}%
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Tasks Completed
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Task Modal */}
        {showAddTaskModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Add Task to Sprint</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowAddTaskModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Task Title
                  </label>
                  <Input placeholder="Implement user authentication" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Story Points
                  </label>
                  <Input type="number" placeholder="8" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Assignee
                  </label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Select team member</option>
                    {selectedSprint.teamMembers.map((member) => (
                      <option key={member} value={member}>
                        {member}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-2 pt-4">
                  <Button className="flex-1">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowAddTaskModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manage Team Modal */}
        {showManageTeamModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Manage Team</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowManageTeamModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Team Members
                  </label>
                  <div className="space-y-2">
                    {selectedSprint.teamMembers.map((member) => (
                      <div
                        key={member}
                        className="flex items-center justify-between p-2 border rounded"
                      >
                        <span>{member}</span>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Input placeholder="Add team member" />
                  <Button>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Button className="w-full">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Demo Modal */}
        {showDemoModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Schedule Demo</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowDemoModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Demo Date
                  </label>
                  <Input type="datetime-local" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Duration
                  </label>
                  <select className="w-full p-2 border rounded-md">
                    <option>30 minutes</option>
                    <option>45 minutes</option>
                    <option>1 hour</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Participants
                  </label>
                  <Textarea placeholder="Add participant emails..." />
                </div>
                <Button className="w-full">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
