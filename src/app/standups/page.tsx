"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Users,
  MessageSquare,
  Plus,
  Sparkles,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loading } from "@/components/ui/loading";
import { MainLayout } from "@/components/layout/main-layout";
import { useStandupGeneration } from "@/hooks/useAI";
import { useCreateStandup } from "@/hooks/useDatabase";

export default function StandupsPage() {
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [teamMembers, setTeamMembers] = useState("");
  const [timeRange, setTimeRange] = useState("24h");
  const [generatedStandup, setGeneratedStandup] = useState<any>(null);

  const {
    generateStandup,
    loading: aiLoading,
    error: aiError,
  } = useStandupGeneration();
  const {
    createStandup,
    loading: saveLoading,
    error: saveError,
  } = useCreateStandup();

  const handleGenerateStandup = async () => {
    if (!teamMembers.trim()) return;

    const members = teamMembers
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean);
    const result = await generateStandup(members, timeRange);

    if (result) {
      setGeneratedStandup(result);
      setShowGenerateModal(false);
    }
  };

  const handleSaveStandup = async () => {
    if (!generatedStandup) return;

    try {
      await createStandup({
        summary: generatedStandup.summary,
        team_velocity: generatedStandup.team_velocity,
        sprint_progress: generatedStandup.sprint_progress,
        blockers: generatedStandup.blockers,
        recommendations: generatedStandup.recommendations,
        date: new Date().toISOString(),
      });
      setGeneratedStandup(null);
    } catch (err) {
      console.error("Failed to save standup:", err);
    }
  };

  // Mock data for demonstration
  const recentStandups = [
    {
      id: 1,
      date: "2024-01-15",
      summary: "Team made good progress on authentication features",
      participants: ["John", "Jane", "Bob"],
      blockers: ["API integration delayed"],
      velocity: 24,
    },
    {
      id: 2,
      date: "2024-01-14",
      summary: "Completed user dashboard implementation",
      participants: ["John", "Jane", "Bob"],
      blockers: [],
      velocity: 28,
    },
  ];

  const upcomingStandups = [
    {
      id: 1,
      date: "2024-01-16",
      time: "09:00 AM",
      participants: ["John", "Jane", "Bob", "Alice"],
      type: "Daily Standup",
    },
    {
      id: 2,
      date: "2024-01-17",
      time: "10:00 AM",
      participants: ["John", "Jane", "Bob", "Alice"],
      type: "Sprint Planning",
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Standups</h1>
            <p className="text-muted-foreground">
              Daily standups and team communication
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Standup
            </Button>
            <Button onClick={() => setShowGenerateModal(true)}>
              <Sparkles className="mr-2 h-4 w-4" />
              AI Generate Standup
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Team Members</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Completed Today</p>
                  <p className="text-2xl font-bold">12</p>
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
                  <p className="text-sm font-medium">Active Blockers</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Team Velocity</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Standups */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Standups</CardTitle>
              <CardDescription>
                Latest team updates and progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentStandups.map((standup) => (
                  <div key={standup.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {new Date(standup.date).toLocaleDateString()}
                        </span>
                      </div>
                      <Badge variant="outline">{standup.velocity} SP</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {standup.summary}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {standup.participants.join(", ")}
                        </span>
                      </div>
                      {standup.blockers.length > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {standup.blockers.length} blocker
                          {standup.blockers.length > 1 ? "s" : ""}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Standups */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Standups</CardTitle>
              <CardDescription>Scheduled meetings and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingStandups.map((standup) => (
                  <div key={standup.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {standup.time}
                        </span>
                      </div>
                      <Badge variant="outline">{standup.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {new Date(standup.date).toLocaleDateString()}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {standup.participants.length} participants
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generated Standup Results */}
        {generatedStandup && (
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5" />
                <span>AI Generated Standup</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    {generatedStandup.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Team Velocity</h4>
                    <p className="text-2xl font-bold">
                      {generatedStandup.team_velocity}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Sprint Progress</h4>
                    <p className="text-2xl font-bold">
                      {Math.round(generatedStandup.sprint_progress * 100)}%
                    </p>
                  </div>
                </div>

                {generatedStandup.blockers &&
                  generatedStandup.blockers.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Blockers</h4>
                      <ul className="space-y-1">
                        {generatedStandup.blockers.map(
                          (blocker: string, index: number) => (
                            <li
                              key={index}
                              className="text-sm text-muted-foreground flex items-center space-x-2"
                            >
                              <AlertCircle className="h-3 w-3 text-red-500" />
                              <span>{blocker}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                {generatedStandup.recommendations &&
                  generatedStandup.recommendations.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Recommendations</h4>
                      <ul className="space-y-1">
                        {generatedStandup.recommendations.map(
                          (rec: string, index: number) => (
                            <li
                              key={index}
                              className="text-sm text-muted-foreground flex items-center space-x-2"
                            >
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              <span>{rec}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                <div className="flex items-center space-x-2 pt-4">
                  <Button onClick={handleSaveStandup} disabled={saveLoading}>
                    {saveLoading ? (
                      <Loading size="sm" />
                    ) : (
                      <>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Save Standup
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setGeneratedStandup(null)}
                  >
                    Discard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Generate Standup Modal */}
        {showGenerateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Generate Standup</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowGenerateModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Team Members
                  </label>
                  <Input
                    placeholder="John, Jane, Bob (comma separated)"
                    value={teamMembers}
                    onChange={(e) => setTeamMembers(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Time Range
                  </label>
                  <select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="24h">Last 24 hours</option>
                    <option value="48h">Last 48 hours</option>
                    <option value="1w">Last week</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2 pt-4">
                  <Button onClick={handleGenerateStandup} disabled={aiLoading}>
                    {aiLoading ? (
                      <Loading size="sm" />
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowGenerateModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
