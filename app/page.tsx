"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { KanbanBoard } from "@/components/kanban-board"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

const BOARDS = [
  { id: "1", name: "Platform Launch" },
  { id: "2", name: "Marketing Plan" },
  { id: "3", name: "Roadmap" },
]

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedBoard, setSelectedBoard] = useState("1")
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) setSidebarOpen(false)
  }, [isMobile])

  if (!mounted) return null

  const currentBoard = BOARDS.find((b) => b.id === selectedBoard)

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar
        open={sidebarOpen}
        selectedBoard={selectedBoard}
        boards={BOARDS}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onSelectBoard={(boardId) => {
          setSelectedBoard(boardId)
          if (isMobile) setSidebarOpen(false)
        }}
      />

      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 md:p-6 border-b border-border gap-2">
          <div className="flex items-center gap-3">
            {isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
                <Menu size={20} />
              </Button>
            )}
            <h1 className="text-lg md:text-2xl font-bold text-balance">{currentBoard?.name}</h1>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-6">
          <KanbanBoard boardId={selectedBoard} />
        </div>
      </main>
    </div>
  )
}
