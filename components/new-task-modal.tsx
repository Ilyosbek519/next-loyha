"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Task } from "./kanban-board"

interface NewTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (task: Task) => void
}

export function NewTaskModal({ isOpen, onClose, onAdd }: NewTaskModalProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState<"todo" | "doing" | "done">("todo")
  const [subtasks, setSubtasks] = useState<{ id: string; title: string }[]>([])
  const [subtaskInput, setSubtaskInput] = useState("")

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setSubtasks([...subtasks, { id: Date.now().toString(), title: subtaskInput }])
      setSubtaskInput("")
    }
  }

  const handleRemoveSubtask = (id: string) => {
    setSubtasks(subtasks.filter((s) => s.id !== id))
  }

  const handleSubmit = () => {
    if (title.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title,
        description,
        status,
        subtasks: subtasks.map((s) => ({ ...s, completed: false })),
      }
      onAdd(newTask)
      setTitle("")
      setDescription("")
      setStatus("todo")
      setSubtasks([])
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-card text-card-foreground rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="text-xl font-bold">Add New Task</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Title</label>
            <Input
              placeholder="e.g. Take coffee break"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Description</label>
            <textarea
              placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-primary resize-none"
              rows={3}
            />
          </div>

          {/* Subtasks */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Subtasks</label>
            <div className="space-y-2 mb-3">
              {subtasks.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-2">
                  <Input value={subtask.title} readOnly className="flex-1" />
                  <button
                    onClick={() => handleRemoveSubtask(subtask.id)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="e.g. Make coffee"
                value={subtaskInput}
                onChange={(e) => setSubtaskInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddSubtask()}
              />
              <Button type="button" variant="outline" onClick={handleAddSubtask} disabled={!subtaskInput.trim()}>
                Add
              </Button>
            </div>
            <Button variant="ghost" className="w-full mt-2 text-sidebar-primary" onClick={handleAddSubtask}>
              + Add New Subtask
            </Button>
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Status</label>
            <Select value={status} onValueChange={(value) => setStatus(value as "todo" | "doing" | "done")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">Todo</SelectItem>
                <SelectItem value="doing">Doing</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
              disabled={!title.trim()}
            >
              Create Task
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
