"use client"

import { Button } from "@/components/ui/button"
import { PanelLeftOpen, PanelLeftClose } from "lucide-react"

type EditorNavbarProps = {
  isSidebarOpen?: boolean
  onToggle?: () => void
}

export default function EditorNavbar({
  isSidebarOpen = false,
  onToggle,
}: EditorNavbarProps) {
  return (
    <header className="h-14 flex items-center justify-between px-4 bg-background border-b border-border z-40">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onToggle} aria-label="Toggle sidebar">
          {isSidebarOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center">{/* center area reserved */}</div>

      <div className="flex items-center gap-2">{/* right area - intentionally empty for now */}</div>
    </header>
  )
}
