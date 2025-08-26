"use client";

import { useState } from "react";
import {
  X,
  Plus,
  Sparkles,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTaskGeneration } from "@/hooks/useAI";
import { useCreateTicket, useProjects } from "@/hooks/useDatabase";
import { type GeneratedTask } from "@/lib/gemini-helper";

interface TaskGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTasksGenerated: (tasks: GeneratedTask[]) => void;
}

export function TaskGenerationModal({
  isOpen,
  onClose,
  onTasksGenerated,
}: TaskGenerationModalProps) {
  const [description, setDescription] = useState("");
  const [numTasks, setNumTasks] = useState(5);
  const [projectId, setProjectId] = useState("");
  const { data, loading, error, generateTasks } = useTaskGeneration();
  const { createTicket, loading: saving, error: saveError } = useCreateTicket();
  const { data: projects } = useProjects();

  // Default project selection
  const defaultProjectId = projects?.[0]?.id ? String(projects[0].id) : "";
  if (!projectId && defaultProjectId) {
    // This is safe because this component is client-only and re-rendered
    // Avoid setState in render loops by only setting when empty
    setProjectId(defaultProjectId);
  }

  const handleGenerate = async () => {
    if (!description.trim()) return;

    // This will make an OpenAI API call - only triggered by user action
    const result = await generateTasks(description, {}, numTasks);
    // Don't automatically save tasks - let user review and add them manually
  };

  const handleAddTasks = async () => {
    if (!data?.tasks) return;

    console.log("Adding tasks to database:", data.tasks.length);

    // Save tasks to Supabase
    const savedTasks = [];
    for (const task of data.tasks) {
      try {
        const savedTask = await createTicket({
          title: task.title,
          description: task.description,
          project_id: projectId || defaultProjectId,
          priority: task.priority,
          estimated_hours: task.estimated_hours,
          labels: task.tags,
          epic: task.epic,
          status: "draft",
        });
        savedTasks.push(savedTask);
        console.log("Saved task:", savedTask);
      } catch (err) {
        console.error("Failed to save task:", err);
      }
    }

    console.log("All tasks saved:", savedTasks.length);
    onTasksGenerated(data.tasks);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-background rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle>AI Task Generation</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Describe what you need
              </label>
              <Textarea
                placeholder="e.g., We need to implement user authentication with OAuth2, add dark mode support, and improve the mobile app performance..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Number of tasks to generate
              </label>
              <Input
                type="number"
                min={1}
                max={20}
                value={numTasks}
                onChange={(e) => setNumTasks(parseInt(e.target.value) || 5)}
                className="w-32"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Project</label>
              <select
                className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              >
                {!projects?.length && <option value="">No projects</option>}
                {projects?.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-red-700">{error}</span>
            </div>
          )}

          {saveError && (
            <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-red-700">
                Failed to save tasks: {saveError}
              </span>
            </div>
          )}

          {/* Generated Tasks Preview */}
          {data?.tasks && (
            <div className="space-y-4">
              <h3 className="font-medium">Generated Tasks</h3>
              <div className="space-y-3">
                {data.tasks.map((task, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{task.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {task.description}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {task.priority}
                            </Badge>
                            {task.estimated_hours && (
                              <Badge variant="outline" className="text-xs">
                                {task.estimated_hours}h
                              </Badge>
                            )}
                            {task.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {data.complexity_analysis && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">
                      Complexity Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      {typeof data.complexity_analysis === "string"
                        ? data.complexity_analysis
                        : JSON.stringify(data.complexity_analysis, null, 2)}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">
                  Total Estimated Hours:
                </span>
                <span className="text-lg font-bold">
                  {data.total_estimated_hours}h
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {!data?.tasks ? (
              <Button
                onClick={handleGenerate}
                disabled={loading || !description.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Tasks
                  </>
                )}
              </Button>
            ) : (
              <Button onClick={handleAddTasks} disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding Tasks...
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Tasks
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
