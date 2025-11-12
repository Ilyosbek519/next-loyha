"use client"

import type { Task } from "./kanban-board"
import { Card } from "@/components/ui/card"

interface TaskCardProps {
  task: Task
  onClick: () => void
  onSubtaskToggle: (taskId: string, subtaskId: string) => void
}

export function TaskCard({ task, onClick, onSubtaskToggle }: TaskCardProps) {
  const completedSubtasks = task.subtasks.filter((s) => s.completed).length

  return (
    <Card
      className="p-4 cursor-pointer hover:bg-card/80 transition-colors hover:shadow-md dark:hover:shadow-sm"
      onClick={onClick}
    >
      <h4 className="font-semibold mb-3 text-foreground">{task.title}</h4>
      {task.subtasks.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {completedSubtasks} of {task.subtasks.length} subtasks
        </p>
      )}
    </Card>
  )
}
