"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CardTitle } from "@/components/ui/card";
import { Loading } from "@/components/ui/loading";
import { useCreateTicket, useProjects } from "@/hooks/useDatabase";

type Priority = "low" | "medium" | "high" | "critical";
type Status = "draft" | "active" | "completed" | "cancelled" | "archived";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTaskCreated?: () => void;
  initialStatus?: Status;
}

export function AddTaskModal({
  isOpen,
  onClose,
  onTaskCreated,
  initialStatus = "draft",
}: AddTaskModalProps) {
  const { data: projects } = useProjects();
  const { createTicket, loading, error } = useCreateTicket();

  const defaultProjectId = useMemo(() => projects?.[0]?.id ?? "", [projects]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [storyPoints, setStoryPoints] = useState<number | "">("");
  const [labelsInput, setLabelsInput] = useState("");
  const [status, setStatus] = useState<Status>(initialStatus);

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus]);

  useEffect(() => {
    if (!projectId && defaultProjectId) {
      setProjectId(defaultProjectId);
    }
  }, [defaultProjectId, projectId]);

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!title.trim() || !projectId) return;

    const labels = labelsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    await createTicket({
      title,
      description,
      project_id: projectId,
      status,
      priority,
      story_points: typeof storyPoints === "number" ? storyPoints : undefined,
      labels,
    });

    onTaskCreated?.();
    onClose();
    // reset
    setTitle("");
    setDescription("");
    setLabelsInput("");
    setStoryPoints("");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-background rounded-lg shadow-lg w-full max-w-xl mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <CardTitle>Create Task</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 space-y-4">
          {error && <div className="text-sm text-red-600">{String(error)}</div>}

          <div>
            <label className="text-sm font-medium mb-2 block">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short, clear summary"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Details, acceptance criteria, links..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <div>
              <label className="text-sm font-medium mb-2 block">Status</label>
              <select
                className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
              >
                <option value="draft">Backlog</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Priority</label>
              <select
                className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Story Points
              </label>
              <Input
                type="number"
                min={0}
                value={storyPoints}
                onChange={(e) =>
                  setStoryPoints(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                placeholder="e.g., 3"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              Labels (comma separated)
            </label>
            <Input
              value={labelsInput}
              onChange={(e) => setLabelsInput(e.target.value)}
              placeholder="frontend, api, design"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 p-6 border-t">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={loading || !title || !projectId}
          >
            {loading ? <Loading size="sm" /> : "Create Task"}
          </Button>
        </div>
      </div>
    </div>
  );
}
