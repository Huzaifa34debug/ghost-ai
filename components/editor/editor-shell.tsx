"use client"

import React, { useState } from "react"
import EditorNavbar from "@/components/editor-navbar"
import ProjectSidebar from "@/components/editor/project-sidebar"

type Props = {
  children: React.ReactNode
}

export default function EditorShell({ children }: Props) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-full relative">
      <EditorNavbar isSidebarOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen((s) => !s)} />

      <ProjectSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="pt-14">{children}</main>
    </div>
  )
}
