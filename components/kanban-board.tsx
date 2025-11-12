"use client"

import { useState } from "react"
import { TaskColumn } from "./task-column"
import { TaskModal } from "./task-modal"
import { NewTaskModal } from "./new-task-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface Task {
  id: string
  title: string
  subtasks: { id: string; title: string; completed: boolean }[]
  status: "todo" | "doing" | "done"
  description: string
}

interface BoardData {
  [boardId: string]: Task[]
}

const boardsData: BoardData = {
  "1": [
    {
      id: "1",
      title: "Build UI for onboarding flow",
      subtasks: [
        { id: "1-1", title: "Design prototype", completed: false },
        { id: "1-2", title: "Create responsive layout", completed: false },
      ],
      status: "todo",
      description: "",
    },
    {
      id: "2",
      title: "Build UI for search",
      subtasks: [{ id: "2-1", title: "Search input component", completed: false }],
      status: "todo",
      description: "",
    },
    {
      id: "3",
      title: "Build settings UI",
      subtasks: [
        { id: "3-1", title: "Settings panel", completed: false },
        { id: "3-2", title: "Save settings", completed: false },
      ],
      status: "todo",
      description: "",
    },
    {
      id: "4",
      title: "Design settings and search pages",
      subtasks: [
        { id: "4-1", title: "Design", completed: true },
        { id: "4-2", title: "Implement", completed: false },
      ],
      status: "doing",
      description: "Create the visual design for settings and search pages",
    },
    {
      id: "5",
      title: "Conduct 5 wireframe tests",
      subtasks: [{ id: "5-1", title: "Test 1", completed: false }],
      status: "done",
      description: "",
    },
  ],
  "2": [
    {
      id: "m1",
      title: "Social media strategy",
      subtasks: [
        { id: "m1-1", title: "Research competitors", completed: true },
        { id: "m1-2", title: "Create content calendar", completed: false },
      ],
      status: "doing",
      description: "Develop comprehensive social media marketing plan",
    },
    {
      id: "m2",
      title: "Email campaign setup",
      subtasks: [{ id: "m2-1", title: "Design email template", completed: false }],
      status: "todo",
      description: "",
    },
  ],
  "3": [
    {
      id: "r1",
      title: "Q1 2025 features",
      subtasks: [
        { id: "r1-1", title: "Define requirements", completed: false },
        { id: "r1-2", title: "Technical design", completed: false },
      ],
      status: "todo",
      description: "Plan features for Q1 2025",
    },
    {
      id: "r2",
      title: "Performance optimization",
      subtasks: [
        { id: "r2-1", title: "Benchmark", completed: true },
        { id: "r2-2", title: "Implement improvements", completed: false },
      ],
      status: "doing",
      description: "",
    },
  ],
}

export function KanbanBoard({ boardId }: { boardId: string }) {
  const [tasks, setTasks] = useState<Task[]>(boardsData[boardId] || [])
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false)

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)))
  }

  const handleSubtaskToggle = (taskId: string, subtaskId: string) => {
    setTasks(
      tasks.map((t) => {
        if (t.id === taskId) {
          return {
            ...t,
            subtasks: t.subtasks.map((s) => (s.id === subtaskId ? { ...s, completed: !s.completed } : s)),
          }
        }
        return t
      }),
    )
  }

  const handleAddTask = (newTask: Task) => {
    setTasks([...tasks, newTask])
    setIsNewTaskOpen(false)
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((t) => t.id !== taskId))
  }

  const todoTasks = tasks.filter((t) => t.status === "todo")
  const doingTasks = tasks.filter((t) => t.status === "doing")
  const doneTasks = tasks.filter((t) => t.status === "done")

  if (boardId === "2") {
    const chartData = [
      { day: 0, real: 0.0, forecast: 0.0 },
      { day: 5, real: 1.0, forecast: 1.8 },
      { day: 10, real: 1.4, forecast: 2.1 },
      { day: 15, real: 1.5, forecast: 3.1 },
      { day: 20, real: 1.2, forecast: 4.0 },
      { day: 25, real: 2.2, forecast: 4.1 },
    ]

    return (
      <div className="space-y-4 md:space-y-6">
        <div className="flex justify-between items-center mb-6 animate-slide-down">
          <h2 className="text-xl md:text-2xl font-bold">Board</h2>
          <Button
            className="gap-2 bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition-smooth w-full sm:w-auto"
            onClick={() => setIsNewTaskOpen(true)}
          >
            <Plus size={18} />
            <span className="text-balance">Add New Task</span>
          </Button>
        </div>

        {/* Column headers with colored dots only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="flex items-center gap-2 pb-4 border-b-2 border-cyan-500">
            <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
            <span className="font-semibold text-sm text-muted-foreground">TODO ({todoTasks.length})</span>
          </div>
          <div className="flex items-center gap-2 pb-4 border-b-2 border-purple-500">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="font-semibold text-sm text-muted-foreground">DOING ({doingTasks.length})</span>
          </div>
          <div className="flex items-center gap-2 pb-4 border-b-2 border-emerald-500">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="font-semibold text-sm text-muted-foreground">DONE ({doneTasks.length})</span>
          </div>
        </div>

        {/* Data table instead of chart */}
        <div className="overflow-x-auto bg-card rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Trading Days</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Real (%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Forecast (%)</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((row, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm text-foreground font-medium">{row.day}</td>
                  <td className="px-4 py-3 text-sm text-foreground">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-black dark:bg-white"></span>
                      {row.real.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-black dark:bg-white"></span>
                      {row.forecast.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <NewTaskModal isOpen={isNewTaskOpen} onClose={() => setIsNewTaskOpen(false)} onAdd={handleAddTask} />
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 animate-slide-down">
        <div className="flex gap-8">
          <h2 className="text-xl md:text-2xl font-bold">Board</h2>
        </div>
        <Button
          className="gap-2 bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition-smooth w-full sm:w-auto"
          onClick={() => setIsNewTaskOpen(true)}
        >
          <Plus size={18} />
          <span className="text-balance">Add New Task</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <TaskColumn
          title="TODO"
          color="bg-cyan-500"
          count={todoTasks.length}
          tasks={todoTasks}
          onTaskClick={handleTaskClick}
          onSubtaskToggle={handleSubtaskToggle}
        />
        <TaskColumn
          title="DOING"
          color="bg-purple-500"
          count={doingTasks.length}
          tasks={doingTasks}
          onTaskClick={handleTaskClick}
          onSubtaskToggle={handleSubtaskToggle}
        />
        <TaskColumn
          title="DONE"
          color="bg-emerald-500"
          count={doneTasks.length}
          tasks={doneTasks}
          onTaskClick={handleTaskClick}
          onSubtaskToggle={handleSubtaskToggle}
        />
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedTask(null)
          }}
          onUpdate={handleTaskUpdate}
          onSubtaskToggle={handleSubtaskToggle}
          onDelete={handleDeleteTask}
        />
      )}

      <NewTaskModal isOpen={isNewTaskOpen} onClose={() => setIsNewTaskOpen(false)} onAdd={handleAddTask} />
    </div>
  )
}
