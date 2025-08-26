"use client";

import { useState } from "react";
import {
  Plus,
  Calendar,
  Users,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Heart,
  Zap,
  Target,
  MoreVertical,
  ThumbsUp,
  ThumbsDown,
  Edit,
  Trash2,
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

// Mock data
const retrospectives = [
  {
    id: 1,
    sprint: "Sprint 14",
    date: "2024-01-01",
    status: "completed",
    participants: [
      "Sarah Chen",
      "Mike Johnson",
      "Alex Rodriguez",
      "Emma Wilson",
    ],
    duration: "45 minutes",
    actionItems: 8,
    completedActions: 6,
  },
  {
    id: 2,
    sprint: "Sprint 13",
    date: "2023-12-15",
    status: "completed",
    participants: ["Sarah Chen", "Mike Johnson", "Alex Rodriguez"],
    duration: "40 minutes",
    actionItems: 6,
    completedActions: 5,
  },
  {
    id: 3,
    sprint: "Sprint 15",
    date: "2024-01-15",
    status: "scheduled",
    participants: [
      "Sarah Chen",
      "Mike Johnson",
      "Alex Rodriguez",
      "Emma Wilson",
      "David Kim",
    ],
    duration: "45 minutes",
    actionItems: 0,
    completedActions: 0,
  },
];

const feedbackCategories = {
  start: {
    title: "Start Doing",
    icon: TrendingUp,
    color: "bg-green-100 text-green-800 border-green-200",
    items: [
      {
        id: 1,
        text: "Daily code reviews for better code quality",
        author: "Sarah Chen",
        votes: 5,
        status: "implemented",
      },
      {
        id: 2,
        text: "Automated testing for all new features",
        author: "Mike Johnson",
        votes: 4,
        status: "in-progress",
      },
    ],
  },
  stop: {
    title: "Stop Doing",
    icon: TrendingDown,
    color: "bg-red-100 text-red-800 border-red-200",
    items: [
      {
        id: 3,
        text: "Last-minute scope changes during sprint",
        author: "Alex Rodriguez",
        votes: 6,
        status: "implemented",
      },
    ],
  },
  continue: {
    title: "Continue Doing",
    icon: CheckCircle,
    color: "bg-blue-100 text-blue-800 border-blue-200",
    items: [
      {
        id: 4,
        text: "Daily standups with clear action items",
        author: "Emma Wilson",
        votes: 7,
        status: "implemented",
      },
      {
        id: 5,
        text: "Pair programming for complex features",
        author: "David Kim",
        votes: 3,
        status: "implemented",
      },
    ],
  },
  improve: {
    title: "Improve",
    icon: Target,
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    items: [
      {
        id: 6,
        text: "Documentation quality and completeness",
        author: "Sarah Chen",
        votes: 4,
        status: "in-progress",
      },
      {
        id: 7,
        text: "Communication between frontend and backend teams",
        author: "Mike Johnson",
        votes: 5,
        status: "planning",
      },
    ],
  },
};

const actionItems = [
  {
    id: 1,
    description: "Set up automated testing pipeline",
    assignee: "Mike Johnson",
    dueDate: "2024-01-20",
    status: "completed",
    priority: "high",
  },
  {
    id: 2,
    description: "Create documentation templates",
    assignee: "Sarah Chen",
    dueDate: "2024-01-25",
    status: "in-progress",
    priority: "medium",
  },
  {
    id: 3,
    description: "Implement code review guidelines",
    assignee: "Alex Rodriguez",
    dueDate: "2024-01-30",
    status: "planning",
    priority: "high",
  },
];

export default function RetrospectivesPage() {
  const [activeRetro, setActiveRetro] = useState(retrospectives[2]);
  const [isInRetro, setIsInRetro] = useState(false);
  const [newFeedback, setNewFeedback] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("start");

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Retrospectives
            </h1>
            <p className="text-muted-foreground">
              Reflect, learn, and improve as a team
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Retrospective
          </Button>
        </div>

        {/* Current Retrospective Status */}
        {activeRetro && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold">
                      {activeRetro.sprint} Retrospective
                    </h3>
                    <Badge
                      variant={
                        activeRetro.status === "completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {activeRetro.status === "completed"
                        ? "Completed"
                        : "Scheduled"}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    {new Date(activeRetro.date).toLocaleDateString()} •{" "}
                    {activeRetro.participants.length} participants
                  </p>
                </div>
                {activeRetro.status === "scheduled" && (
                  <div className="flex items-center space-x-2">
                    <Button variant="outline">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send Reminder
                    </Button>
                    <Button onClick={() => setIsInRetro(true)}>
                      <Users className="mr-2 h-4 w-4" />
                      Start Retrospective
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Retrospective Interface */}
        {isInRetro && (
          <div className="space-y-6">
            {/* Feedback Board */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Feedback Board</CardTitle>
                  <Button variant="outline" onClick={() => setIsInRetro(false)}>
                    End Retrospective
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {Object.entries(feedbackCategories).map(([key, category]) => (
                    <div key={key} className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <category.icon className="h-5 w-5" />
                        <h3 className="font-semibold">{category.title}</h3>
                      </div>
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <Card
                            key={item.id}
                            className="border-l-4 border-l-primary"
                          >
                            <CardContent className="p-3">
                              <p className="text-sm mb-2">{item.text}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  by {item.author}
                                </span>
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <ThumbsUp className="h-3 w-3" />
                                    <span className="ml-1 text-xs">
                                      {item.votes}
                                    </span>
                                  </Button>
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${category.color}`}
                                  >
                                    {item.status}
                                  </Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                        <Button
                          variant="outline"
                          className="w-full border-dashed"
                          onClick={() => setSelectedCategory(key)}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Add Feedback
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add Feedback Modal */}
            {selectedCategory && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    Add Feedback -{" "}
                    {
                      feedbackCategories[
                        selectedCategory as keyof typeof feedbackCategories
                      ].title
                    }
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Share your feedback..."
                    value={newFeedback}
                    onChange={(e) => setNewFeedback(e.target.value)}
                    rows={3}
                  />
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedCategory("")}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        setNewFeedback("");
                        setSelectedCategory("");
                      }}
                    >
                      Add Feedback
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Action Items */}
        <Card>
          <CardHeader>
            <CardTitle>Action Items</CardTitle>
            <CardDescription>
              Track progress on improvement initiatives
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {actionItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium">{item.description}</h4>
                      <Badge
                        variant={
                          item.priority === "high"
                            ? "destructive"
                            : item.priority === "medium"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {item.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Assigned to {item.assignee} • Due{" "}
                      {new Date(item.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        item.status === "completed"
                          ? "default"
                          : item.status === "in-progress"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {item.status}
                    </Badge>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Retrospective History & Stats */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Retrospectives */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Retrospectives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retrospectives.map((retro) => (
                  <div
                    key={retro.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{retro.sprint}</h4>
                        <Badge
                          variant={
                            retro.status === "completed"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {retro.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(retro.date).toLocaleDateString()} •{" "}
                        {retro.participants.length} participants
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {retro.actionItems} action items
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {retro.completedActions} completed
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Retrospective Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Retrospectives</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Action Items Created</span>
                  <span className="font-semibold">45</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Action Items Completed</span>
                  <span className="font-semibold">38</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Completion Rate</span>
                  <span className="font-semibold">84%</span>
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
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Retrospective
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                >
                  <Target className="mr-2 h-4 w-4" />
                  Create Action Items
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  View Trends
                </Button>
              </CardContent>
            </Card>

            {/* Team Sentiment */}
            <Card>
              <CardHeader>
                <CardTitle>Team Sentiment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Overall Satisfaction</span>
                  <div className="flex items-center space-x-1">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span className="font-semibold">4.2/5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Process Improvement</span>
                  <div className="flex items-center space-x-1">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span className="font-semibold">3.8/5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Communication</span>
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="h-4 w-4 text-blue-500" />
                    <span className="font-semibold">4.5/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
