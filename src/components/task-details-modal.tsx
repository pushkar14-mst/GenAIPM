"use client";

import { useEffect, useState } from "react";
import {
  X,
  Edit,
  Save,
  User,
  Calendar,
  Tag,
  MessageSquare,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loading } from "@/components/ui/loading";
import { useUpdateTicket } from "@/hooks/useDatabase";

interface TaskDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: any;
  onTaskUpdated: () => void;
}

export function TaskDetailsModal({
  isOpen,
  onClose,
  task,
  onTaskUpdated,
}: TaskDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const { updateTicket, loading, error } = useUpdateTicket();

  // Sync local state when task changes
  useEffect(() => {
    setEditedTask(task);
    setIsEditing(false);
  }, [task]);

  const handleSave = async () => {
    if (!task?.id) return;

    try {
      await updateTicket(task.id, {
        title: editedTask.title,
        description: editedTask.description,
        priority: editedTask.priority,
        story_points: editedTask.storyPoints,
        labels: editedTask.tags,
        status: editedTask.status,
      });
      setIsEditing(false);
      onTaskUpdated();
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!task?.id) return;

    try {
      await updateTicket(task.id, { status: newStatus });
      onTaskUpdated();
    } catch (err) {
      console.error("Failed to update task status:", err);
    }
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-background rounded-xl shadow-2xl max-w-3xl w-full mx-4 overflow-hidden border">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex items-center gap-3 min-w-0">
            <CardTitle className="truncate">Task Details</CardTitle>
            <Badge
              variant="outline"
              className={`${
                task.status === "completed"
                  ? "bg-green-100 text-green-800"
                  : task.status === "active"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {task.status}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button size="sm" onClick={handleSave} disabled={loading}>
                  {loading ? (
                    <Loading size="sm" />
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 md:p-6 space-y-6">
          {/* Error Display */}
          {error && (
            <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-red-700">{error}</span>
            </div>
          )}

          {/* Two-column layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main column */}
            <div className="md:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                {isEditing ? (
                  <Input
                    value={editedTask.title}
                    onChange={(e) =>
                      setEditedTask({ ...editedTask, title: e.target.value })
                    }
                    placeholder="Task title"
                  />
                ) : (
                  <h2 className="text-xl font-semibold leading-snug">
                    {task.title}
                  </h2>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Description
                </label>
                {isEditing ? (
                  <Textarea
                    value={editedTask.description}
                    onChange={(e) =>
                      setEditedTask({
                        ...editedTask,
                        description: e.target.value,
                      })
                    }
                    placeholder="Task description"
                    rows={6}
                    className="resize-y"
                  />
                ) : (
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {task.description || "No description"}
                  </p>
                )}
              </div>

              {/* Comments */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Comments
                </label>
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {task.comments || 0} comments
                  </span>
                </div>
              </div>
            </div>

            {/* Side column */}
            <div className="space-y-4">
              {/* Status */}
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium mb-2">Status</div>
                {isEditing ? (
                  <select
                    className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                    value={editedTask.status}
                    onChange={(e) =>
                      setEditedTask({ ...editedTask, status: e.target.value })
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusChange("draft")}
                      disabled={task.status === "draft"}
                    >
                      Draft
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusChange("active")}
                      disabled={task.status === "active"}
                    >
                      Active
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusChange("completed")}
                      disabled={task.status === "completed"}
                    >
                      Complete
                    </Button>
                  </div>
                )}
              </div>

              {/* Priority */}
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium mb-2">Priority</div>
                {isEditing ? (
                  <select
                    className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                    value={editedTask.priority}
                    onChange={(e) =>
                      setEditedTask({ ...editedTask, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                ) : (
                  <Badge
                    variant="outline"
                    className={`${
                      task.priority === "critical"
                        ? "bg-red-100 text-red-800"
                        : task.priority === "high"
                        ? "bg-orange-100 text-orange-800"
                        : task.priority === "medium"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {task.priority}
                  </Badge>
                )}
              </div>

              {/* Story Points */}
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium mb-2">Story Points</div>
                {isEditing ? (
                  <Input
                    type="number"
                    value={editedTask.storyPoints}
                    onChange={(e) =>
                      setEditedTask({
                        ...editedTask,
                        storyPoints: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="Story points"
                    className="w-28"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{task.storyPoints || 0} SP</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium mb-2">Tags</div>
                {isEditing ? (
                  <Input
                    value={editedTask.tags?.join(", ") || ""}
                    onChange={(e) =>
                      setEditedTask({
                        ...editedTask,
                        tags: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="frontend, api, design"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {task.tags?.length ? (
                      task.tags.map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">No tags</span>
                    )}
                  </div>
                )}
              </div>

              {/* Assignee */}
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium mb-2">Assignee</div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm">
                    {task.assignee || "Unassigned"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
