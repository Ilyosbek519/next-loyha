"use client"

import type { Task } from "./kanban-board"
import { TaskCard } from "./task-card"

interface TaskColumnProps {
  title: string
  color: string
  count: number
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onSubtaskToggle: (taskId: string, subtaskId: string) => void
}

export function TaskColumn({ title, color, count, tasks, onTaskClick, onSubtaskToggle }: TaskColumnProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
        <h3 className="font-semibold text-muted-foreground">
          {title} ({count})
        </h3>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} onSubtaskToggle={onSubtaskToggle} />
        ))}
      </div>
    </div>
  )
}
