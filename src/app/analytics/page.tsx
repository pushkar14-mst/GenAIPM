"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Calendar,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Award,
  Download,
  RefreshCw,
  Sparkles,
  Filter,
  X,
  FileText,
  Share2,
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
import { useVelocityPrediction } from "@/hooks/useAI";

// Mock data
const metrics = [
  {
    title: "Team Velocity",
    value: "24.5",
    change: "+12%",
    changeType: "positive" as const,
    icon: TrendingUp,
    description: "Story points per sprint",
  },
  {
    title: "Sprint Completion Rate",
    value: "92%",
    change: "+5%",
    changeType: "positive" as const,
    icon: Target,
    description: "Last 6 sprints",
  },
  {
    title: "Average Cycle Time",
    value: "4.2",
    change: "-8%",
    changeType: "positive" as const,
    icon: Clock,
    description: "Days per task",
  },
  {
    title: "Team Satisfaction",
    value: "4.6",
    change: "+0.3",
    changeType: "positive" as const,
    icon: Award,
    description: "Out of 5.0",
  },
];

const sprintData = [
  { sprint: "Sprint 10", velocity: 22, completed: 18, planned: 20 },
  { sprint: "Sprint 11", velocity: 24, completed: 20, planned: 22 },
  { sprint: "Sprint 12", velocity: 26, completed: 22, planned: 24 },
  { sprint: "Sprint 13", velocity: 23, completed: 19, planned: 21 },
  { sprint: "Sprint 14", velocity: 25, completed: 21, planned: 23 },
  { sprint: "Sprint 15", velocity: 24, completed: 16, planned: 20 },
];

const taskDistribution = [
  { category: "Frontend", count: 45, percentage: 35 },
  { category: "Backend", count: 38, percentage: 29 },
  { category: "DevOps", count: 22, percentage: 17 },
  { category: "Design", count: 18, percentage: 14 },
  { category: "Testing", count: 8, percentage: 6 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const [showExportModal, setShowExportModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showInsightsModal, setShowInsightsModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [exportData, setExportData] = useState({
    includeCharts: true,
    includeInsights: true,
    includeMetrics: true,
  });

  const {
    predictVelocity,
    loading: aiLoading,
    error: aiError,
  } = useVelocityPrediction();

  // Event handlers
  const handleTimeRangeChange = (range: string) => {
    setTimeRange(range);
    // Refresh data based on new time range
    refreshData(range);
  };

  const handleExportReport = () => {
    setShowExportModal(true);
  };

  const handleGenerateReport = async () => {
    try {
      // Simulate report generation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Create download link
      const data = {
        metrics,
        sprintData,
        taskDistribution,
        timeRange,
        generatedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `analytics-report-${timeRange}.${exportFormat}`;
      a.click();
      URL.revokeObjectURL(url);

      setShowExportModal(false);
    } catch (err) {
      console.error("Failed to generate report:", err);
    }
  };

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    try {
      // Refresh velocity prediction
      await predictVelocity("team-1", 5);
      // Refresh other metrics
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (err) {
      console.error("Failed to refresh data:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleGenerateInsights = async () => {
    setShowInsightsModal(true);
    try {
      // Generate AI insights
      await predictVelocity("team-1", 5);
    } catch (err) {
      console.error("Failed to generate insights:", err);
    }
  };

  const handleFilterData = () => {
    setShowFilterModal(true);
  };

  const refreshData = async (range: string) => {
    // Simulate data refresh based on time range
    console.log("Refreshing data for range:", range);
  };

  const timeRangeOptions = [
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
    { value: "90d", label: "Last 90 Days" },
    { value: "6m", label: "Last 6 Months" },
    { value: "1y", label: "Last Year" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
            <p className="text-muted-foreground">
              Track your team's performance and project metrics
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleFilterData}>
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button
              variant="outline"
              onClick={handleRefreshData}
              disabled={isRefreshing}
            >
              {isRefreshing ? (
                <Loading size="sm" />
              ) : (
                <RefreshCw className="mr-2 h-4 w-4" />
              )}
              Refresh
            </Button>
            <Button onClick={handleExportReport}>
              <BarChart3 className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center space-x-2">
          {timeRangeOptions.map((option) => (
            <Button
              key={option.value}
              variant={timeRange === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleTimeRangeChange(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card
              key={metric.title}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleGenerateInsights()}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <metric.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  {metric.changeType === "positive" ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span
                    className={
                      metric.changeType === "positive"
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {metric.change}
                  </span>
                  <span>{metric.description}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Velocity Trend */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Velocity Trend</CardTitle>
                  <CardDescription>
                    Team velocity over the last 6 sprints
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateInsights}
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-sm">Actual Velocity</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-300 rounded-full" />
                    <span className="text-sm">Planned Velocity</span>
                  </div>
                </div>
                <div className="h-64 bg-muted/50 rounded-lg p-4">
                  <div className="h-full flex items-end space-x-2">
                    {sprintData.map((sprint, index) => (
                      <div
                        key={sprint.sprint}
                        className="flex-1 flex flex-col items-center space-y-2"
                      >
                        <div className="flex flex-col items-center space-y-1">
                          <div
                            className="w-full bg-blue-500 rounded-t"
                            style={{
                              height: `${(sprint.velocity / 30) * 200}px`,
                            }}
                          />
                          <div
                            className="w-full bg-gray-300 rounded-t"
                            style={{
                              height: `${(sprint.planned / 30) * 200}px`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {sprint.sprint}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task Distribution */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Task Distribution</CardTitle>
                  <CardDescription>Tasks by category</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateInsights}
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {taskDistribution.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: `hsl(${
                            Math.random() * 360
                          }, 70%, 50%)`,
                        }}
                      />
                      <span className="text-sm">{item.category}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{item.count}</span>
                      <span className="text-xs text-muted-foreground">
                        ({item.percentage}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* DORA Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>DORA Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Cycle Time</span>
                  <span className="font-semibold">4.2 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Lead Time</span>
                  <span className="font-semibold">8.5 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Deployment Frequency</span>
                  <span className="font-semibold">2.3/week</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Change Failure Rate</span>
                  <span className="font-semibold">5%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quality Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Quality Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Bug Rate</span>
                  <span className="font-semibold text-green-600">2.1%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Code Coverage</span>
                  <span className="font-semibold">87%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Technical Debt</span>
                  <span className="font-semibold text-yellow-600">Medium</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Security Issues</span>
                  <span className="font-semibold text-green-600">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Performance Score</span>
                  <span className="font-semibold">92/100</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>
                  AI-powered recommendations for improvement
                </CardDescription>
              </div>
              <Button variant="outline" onClick={handleGenerateInsights}>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Insights
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="font-medium">Positive Trend</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Team velocity has increased by 12% over the last 3 sprints,
                  indicating improved efficiency.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                  <span className="font-medium">Attention Needed</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Frontend tasks are taking longer than expected. Consider
                  additional resources or training.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="h-4 w-4 text-blue-500" />
                  <span className="font-medium">Recommendation</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Implement pair programming for complex backend tasks to
                  improve code quality and knowledge sharing.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Export Report Modal */}
        {showExportModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Export Report</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowExportModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Export Format
                  </label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="pdf">PDF</option>
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                    <option value="excel">Excel</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Include Sections
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={exportData.includeMetrics}
                        onChange={(e) =>
                          setExportData({
                            ...exportData,
                            includeMetrics: e.target.checked,
                          })
                        }
                      />
                      <span className="text-sm">Key Metrics</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={exportData.includeCharts}
                        onChange={(e) =>
                          setExportData({
                            ...exportData,
                            includeCharts: e.target.checked,
                          })
                        }
                      />
                      <span className="text-sm">Charts & Graphs</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={exportData.includeInsights}
                        onChange={(e) =>
                          setExportData({
                            ...exportData,
                            includeInsights: e.target.checked,
                          })
                        }
                      />
                      <span className="text-sm">AI Insights</span>
                    </label>
                  </div>
                </div>
                <div className="flex items-center space-x-2 pt-4">
                  <Button onClick={handleGenerateReport} className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowExportModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Modal */}
        {showFilterModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Filter Analytics</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowFilterModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Team</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>All Teams</option>
                    <option>Frontend Team</option>
                    <option>Backend Team</option>
                    <option>DevOps Team</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Project
                  </label>
                  <select className="w-full p-2 border rounded-md">
                    <option>All Projects</option>
                    <option>Web App</option>
                    <option>Mobile App</option>
                    <option>API Service</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Metric Type
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Velocity</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Quality</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Performance</span>
                    </label>
                  </div>
                </div>
                <Button className="w-full">
                  <Filter className="mr-2 h-4 w-4" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* AI Insights Modal */}
        {showInsightsModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">AI-Powered Insights</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowInsightsModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">Generated Insights</span>
                </div>
                {aiLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loading size="lg" />
                    <span className="ml-2">Generating insights...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="font-medium">Performance Trend</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Your team's velocity has been consistently improving
                        over the last 3 sprints. This suggests effective process
                        improvements and team collaboration.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                        <span className="font-medium">
                          Areas for Improvement
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Frontend tasks are taking 15% longer than estimated.
                        Consider: - Additional training for new team members -
                        Better task breakdown and estimation - Pair programming
                        for complex UI components
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Recommendations</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        1. Implement automated testing to reduce bug rate 2.
                        Schedule regular code reviews to improve quality 3.
                        Consider adopting a more structured estimation process
                        4. Plan team capacity more conservatively for next
                        sprint
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
