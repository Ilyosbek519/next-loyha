"use client"
import { ChevronLeft, ChevronRight, Plus, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NewBoardModal } from "./new-board-modal"
import { useState } from "react"

interface SidebarProps {
  open: boolean
  selectedBoard: string
  boards: Array<{ id: string; name: string }>
  onToggle: () => void
  onSelectBoard: (boardId: string) => void
  onAddBoard?: (boardName: string, columns: string[]) => void
}

export function Sidebar({ open, selectedBoard, boards, onToggle, onSelectBoard, onAddBoard }: SidebarProps) {
  const [isNewBoardOpen, setIsNewBoardOpen] = useState(false)

  return (
    <>
      <aside
        className={`bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-smooth flex flex-col fixed md:relative z-50 h-screen md:h-auto ${
          open ? "w-64" : "w-0 md:w-20"
        } overflow-hidden`}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between flex-shrink-0">
          {open && (
            <div className="flex items-center gap-2 animate-slide-in-right">
              {/* Tea/Chai Cup Logo */}
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 10H24V20C24 23.3137 21.3137 26 18 26H14C10.6863 26 8 23.3137 8 20V10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M24 12H26C27.1046 12 28 12.8954 28 14V18C28 19.1046 27.1046 20 26 20H24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 6C11 5.44772 11.4477 5 12 5H20C20.5523 5 21 5.44772 21 6V8H11V6Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M13 24C13 24 12 28 16 28C20 28 19 24 19 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
                <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.3" />
              </svg>
              <h2 className="text-lg font-bold text-balance">Kanban</h2>
            </div>
          )}
          {!open && (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 10H24V20C24 23.3137 21.3137 26 18 26H14C10.6863 26 8 23.3137 8 20V10Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M24 12H26C27.1046 12 28 12.8954 28 14V18C28 19.1046 27.1046 20 26 20H24"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M11 6C11 5.44772 11.4477 5 12 5H20C20.5523 5 21 5.44772 21 6V8H11V6Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M13 24C13 24 12 28 16 28C20 28 19 24 19 24"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.3" />
            </svg>
          )}
          <Button variant="ghost" size="icon" onClick={onToggle} className="hover:bg-sidebar-accent transition-smooth">
            {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </Button>
        </div>

        {/* Boards List */}
        <div className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
          {open && (
            <p className="text-xs font-semibold text-sidebar-foreground/60 px-2 animate-fade-in">
              ALL BOARDS ({boards.length})
            </p>
          )}
          {boards.map((board, idx) => (
            <button
              key={board.id}
              onClick={() => onSelectBoard(board.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-smooth flex items-center gap-2 animate-slide-down ${
                selectedBoard === board.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "hover:bg-sidebar-accent text-sidebar-foreground"
              } ${!open && "justify-center"}`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <LayoutGrid size={18} />
              {open && <span className="text-balance">{board.name}</span>}
            </button>
          ))}
        </div>

        {/* Create New Board */}
        <div className="p-3 border-t border-sidebar-border flex-shrink-0">
          <Button
            variant="outline"
            className={`w-full bg-transparent transition-smooth hover:bg-sidebar-accent ${!open && "p-0"}`}
            onClick={() => setIsNewBoardOpen(true)}
          >
            <Plus size={18} />
            {open && <span className="text-balance">Create New Board</span>}
          </Button>
        </div>

        {/* Hide Sidebar Label */}
        {open && (
          <div className="p-3 text-xs text-sidebar-foreground/60 flex-shrink-0 border-t border-sidebar-border animate-fade-in">
            Hide Sidebar
          </div>
        )}
      </aside>
      <NewBoardModal
        isOpen={isNewBoardOpen}
        onClose={() => setIsNewBoardOpen(false)}
        onAdd={(boardName, columns) => {
          if (onAddBoard) {
            onAddBoard(boardName, columns)
          }
          setIsNewBoardOpen(false)
        }}
      />
    </>
  )
}
