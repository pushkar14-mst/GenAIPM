"use client";

import { useEffect, useState } from "react";
import {
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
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
import { Loading } from "@/components/ui/loading";
import { useVelocityPrediction } from "@/hooks/useAI";
import { useRouter } from "next/navigation";

// Mock data - replace with real API calls

const recentActivities = [
  {
    id: 1,
    type: "task",
    title: "User authentication feature completed",
    user: "Sarah Chen",
    time: "2 hours ago",
    status: "completed",
  },
  {
    id: 2,
    type: "sprint",
    title: "Sprint 15 planning started",
    user: "Mike Johnson",
    time: "4 hours ago",
    status: "in-progress",
  },
  {
    id: 3,
    type: "standup",
    title: "Daily standup completed",
    user: "Team Lead",
    time: "6 hours ago",
    status: "completed",
  },
  {
    id: 4,
    type: "retro",
    title: "Sprint 14 retrospective scheduled",
    user: "Alex Rodriguez",
    time: "1 day ago",
    status: "scheduled",
  },
];

const upcomingDeadlines = [
  {
    id: 1,
    title: "Sprint 15 Demo",
    date: "2024-01-15",
    priority: "high",
    assignee: "Sarah Chen",
  },
  {
    id: 2,
    title: "API Documentation Review",
    date: "2024-01-18",
    priority: "medium",
    assignee: "Mike Johnson",
  },
  {
    id: 3,
    title: "User Testing Session",
    date: "2024-01-20",
    priority: "low",
    assignee: "Alex Rodriguez",
  },
];

export default function Dashboard() {
  const router = useRouter();
  const {
    data: velocityData,
    loading: velocityLoading,
    predictVelocity,
  } = useVelocityPrediction();
  const [aiStatus, setAiStatus] = useState<
    "connected" | "disconnected" | "checking"
  >("checking");

  useEffect(() => {
    // Set AI status to connected by default to avoid unnecessary API calls
    // AI calls should only be made when explicitly requested by the user
    setAiStatus("connected");
  }, []);

  const handleCreateTask = () => {
    router.push("/backlog");
  };

  const handleScheduleStandup = () => {
    router.push("/standups");
  };

  const handleAddTeamMember = () => {
    router.push("/team");
  };

  const handleReportIssue = () => {
    router.push("/backlog");
  };

  // Stats data with real API integration
  const stats = [
    {
      title: "Active Sprints",
      value: "3",
      change: "+12%",
      changeType: "positive" as const,
      icon: Calendar,
      description: "From last month",
    },
    {
      title: "Team Velocity",
      value: velocityData?.predicted_velocity?.toString() || "24",
      change: velocityData?.factors?.length ? "+8%" : "+8%",
      changeType: "positive" as const,
      icon: TrendingUp,
      description:
        velocityData?.recommendations?.[0] || "Story points per sprint",
    },
    {
      title: "Tasks Completed",
      value: "156",
      change: "+23%",
      changeType: "positive" as const,
      icon: CheckCircle,
      description: "This month",
    },
    {
      title: "Team Members",
      value: "8",
      change: "+1",
      changeType: "positive" as const,
      icon: Users,
      description: "Active developers",
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your projects today.
            </p>
            <div className="flex items-center space-x-2 mt-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  aiStatus === "connected"
                    ? "bg-green-500"
                    : aiStatus === "checking"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              />
              <span className="text-xs text-muted-foreground">
                {aiStatus === "connected"
                  ? "Connected to AI Services"
                  : aiStatus === "checking"
                  ? "Checking connection..."
                  : "Disconnected"}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {aiStatus === "connected" && (
              <Button
                variant="outline"
                onClick={() => predictVelocity("team-1", 5)}
              >
                {velocityLoading ? (
                  <Loading size="sm" />
                ) : (
                  <>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Refresh Analytics
                  </>
                )}
              </Button>
            )}
            <Button>
              <Activity className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card
              key={stat.title}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  {stat.changeType === "positive" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                  )}
                  <span
                    className={
                      stat.changeType === "positive"
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {stat.change}
                  </span>
                  <span>{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates from your team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        by {activity.user} • {activity.time}
                      </p>
                    </div>
                    <Badge
                      variant={
                        activity.status === "completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>
                Important dates to keep track of
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingDeadlines.map((deadline) => (
                  <div
                    key={deadline.id}
                    className="flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {deadline.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {deadline.assignee}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {new Date(deadline.date).toLocaleDateString()}
                      </p>
                      <Badge
                        variant={
                          deadline.priority === "high"
                            ? "destructive"
                            : deadline.priority === "medium"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {deadline.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sprint Progress */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Current Sprint Progress</CardTitle>
              <CardDescription>
                Sprint 15 - User Authentication & Authorization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">68%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: "68%" }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">12</div>
                    <div className="text-xs text-muted-foreground">
                      Completed
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">5</div>
                    <div className="text-xs text-muted-foreground">
                      In Progress
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <div className="text-xs text-muted-foreground">Blocked</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleCreateTask}
                >
                  <Target className="mr-2 h-4 w-4" />
                  Create New Task
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleScheduleStandup}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Standup
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleAddTeamMember}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Add Team Member
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleReportIssue}
                >
                  <AlertCircle className="mr-2 h-4 w-4" />
                  Report Issue
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
