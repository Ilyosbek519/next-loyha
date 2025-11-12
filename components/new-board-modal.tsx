"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

interface NewBoardModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (boardName: string, columns: string[]) => void
}

export function NewBoardModal({ isOpen, onClose, onAdd }: NewBoardModalProps) {
  const [boardName, setBoardName] = useState("")
  const [columns, setColumns] = useState(["Todo", "Doing", "Done"])
  const [columnInput, setColumnInput] = useState("")

  const handleAddColumn = () => {
    if (columnInput.trim() && !columns.includes(columnInput)) {
      setColumns([...columns, columnInput])
      setColumnInput("")
    }
  }

  const handleRemoveColumn = (column: string) => {
    if (columns.length > 1) {
      setColumns(columns.filter((c) => c !== column))
    }
  }

  const handleSubmit = () => {
    if (boardName.trim() && columns.length > 0) {
      onAdd(boardName, columns)
      setBoardName("")
      setColumns(["Todo", "Doing", "Done"])
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-card text-card-foreground rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-xl font-bold">Add New Board</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Board Name */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Board Name</label>
            <Input
              placeholder="e.g. Web Design"
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
              autoFocus
            />
          </div>

          {/* Board Columns */}
          <div>
            <label className="text-sm font-semibold mb-2 block">Board Columns</label>
            <div className="space-y-2 mb-3">
              {columns.map((column) => (
                <div key={column} className="flex items-center gap-2">
                  <Input value={column} readOnly className="flex-1" />
                  <button
                    onClick={() => handleRemoveColumn(column)}
                    disabled={columns.length === 1}
                    className="p-1 hover:bg-muted rounded transition-colors disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="e.g. In Progress"
                value={columnInput}
                onChange={(e) => setColumnInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddColumn()}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddColumn}
                disabled={!columnInput.trim() || columns.includes(columnInput)}
              >
                Add
              </Button>
            </div>
            <Button variant="ghost" className="w-full mt-2 text-sidebar-primary" onClick={handleAddColumn}>
              + Add New Column
            </Button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
              disabled={!boardName.trim() || columns.length === 0}
            >
              Create New Board
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
