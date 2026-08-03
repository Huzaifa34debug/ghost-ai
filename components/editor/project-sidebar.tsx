"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Plus, X } from "lucide-react"

type ProjectSidebarProps = {
  isOpen: boolean
  onClose?: () => void
}

export default function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-hidden={!isOpen}
      className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[90%] transform bg-background border-r border-border shadow-lg transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-medium">Projects</h3>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close projects">
            <X />
          </Button>
        </header>

        <div className="flex-1 overflow-auto px-4 py-3">
          <Tabs defaultValue="my-projects">
            <TabsList className="w-full">
              <TabsTrigger value="my-projects">My Projects</TabsTrigger>
              <TabsTrigger value="shared">Shared</TabsTrigger>
            </TabsList>

            <div className="mt-3">
              <TabsContent value="my-projects">
                <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
                  No projects yet.
                </div>
              </TabsContent>

              <TabsContent value="shared">
                <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
                  No shared projects.
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <div className="px-4 py-3">
          <Button className="w-full" variant="default" size="default">
            <span className="inline-flex items-center gap-2">
              <Plus />
              New Project
            </span>
          </Button>
        </div>
      </div>
    </aside>
  )
}
