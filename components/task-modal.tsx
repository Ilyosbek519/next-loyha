"use client"

import type { Task } from "./kanban-board"
import { Checkbox } from "@/components/ui/checkbox"
import { X, Trash2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

interface TaskModalProps {
  task: Task
  isOpen: boolean
  onClose: () => void
  onUpdate: (task: Task) => void
  onSubtaskToggle: (taskId: string, subtaskId: string) => void
  onDelete?: (taskId: string) => void
}

export function TaskModal({ task, isOpen, onClose, onUpdate, onSubtaskToggle, onDelete }: TaskModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const [editStatus, setEditStatus] = useState(task.status)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleSaveChanges = () => {
    onUpdate({
      ...task,
      title: editTitle,
      description: editDescription,
      status: editStatus,
    })
    setIsEditing(false)
  }

  const handleDeleteTask = () => {
    if (onDelete) {
      onDelete(task.id)
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      {showDeleteConfirm && (
        <div
          className="bg-card text-card-foreground rounded-lg shadow-lg w-full max-w-md p-6 animate-slide-up"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-lg font-bold text-red-500 mb-2">Delete this task?</h3>
          <p className="text-muted-foreground mb-6">
            Are you sure you want to delete the "{task.title}" task and its subtasks? This action cannot be reversed.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)} className="flex-1 transition-smooth">
              Cancel
            </Button>
            <Button
              onClick={handleDeleteTask}
              className="flex-1 bg-red-500 text-white hover:bg-red-600 transition-smooth"
            >
              Delete
            </Button>
          </div>
        </div>
      )}

      {/* Main modal */}
      {!showDeleteConfirm && (
        <div
          className="bg-card text-card-foreground rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-6 border-b border-border sticky top-0 bg-card">
            <h2 className="text-xl font-bold">{isEditing ? "Edit Task" : task.title}</h2>
            <div className="flex gap-2">
              {isEditing && (
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setEditTitle(task.title)
                    setEditDescription(task.description)
                    setEditStatus(task.status)
                  }}
                  className="p-1 hover:bg-muted rounded transition-smooth"
                >
                  <X size={20} />
                </button>
              )}
              {!isEditing && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-1 hover:bg-red-500/10 rounded transition-smooth text-red-500"
                >
                  <Trash2 size={20} />
                </button>
              )}
              {!isEditing && (
                <button onClick={onClose} className="p-1 hover:bg-muted rounded transition-smooth">
                  <X size={20} />
                </button>
              )}
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Title */}
            {isEditing ? (
              <div>
                <label className="text-sm font-semibold mb-2 block">Title</label>
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full transition-smooth"
                />
              </div>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Title</p>
                <p className="font-semibold">{task.title}</p>
              </div>
            )}

            {/* Description */}
            {isEditing ? (
              <div>
                <label className="text-sm font-semibold mb-2 block">Description</label>
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-primary resize-none transition-smooth"
                  rows={3}
                />
              </div>
            ) : (
              task.description && (
                <div>
                  <p className="text-sm text-muted-foreground">{task.description}</p>
                </div>
              )
            )}

            {/* Subtasks */}
            {task.subtasks.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">
                  Subtasks ({task.subtasks.filter((s) => s.completed).length} of {task.subtasks.length})
                </h3>
                <div className="space-y-2">
                  {task.subtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center gap-3 p-2 rounded hover:bg-muted transition-smooth"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Checkbox
                        id={subtask.id}
                        checked={subtask.completed}
                        onCheckedChange={() => onSubtaskToggle(task.id, subtask.id)}
                        className="cursor-pointer"
                      />
                      <label
                        htmlFor={subtask.id}
                        className={`flex-1 cursor-pointer transition-smooth ${
                          subtask.completed ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {subtask.title}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status */}
            <div>
              <label className="text-sm font-semibold mb-2 block">Current Status</label>
              {isEditing ? (
                <Select value={editStatus} onValueChange={(value) => setEditStatus(value as "todo" | "doing" | "done")}>
                  <SelectTrigger className="w-full transition-smooth">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">Todo</SelectItem>
                    <SelectItem value="doing">Doing</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="px-3 py-2 rounded border border-border bg-muted capitalize transition-smooth">
                  {task.status}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsEditing(false)} className="transition-smooth">
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveChanges}
                  className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition-smooth"
                >
                  Save Changes
                </Button>
              </div>
            )}

            {!isEditing && (
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsEditing(true)} className="transition-smooth">
                  Edit Task
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
