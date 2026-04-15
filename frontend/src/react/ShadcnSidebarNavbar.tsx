import * as React from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

export default function ShadcnSidebarNavbar() {
  return (
    <div className="dark min-h-0 text-foreground">
      <SidebarProvider defaultOpen>
        <AppSidebar />
        <SidebarInset className="pointer-events-none bg-transparent">
          <main className="pointer-events-none relative min-h-0 bg-transparent">
            <header className="pointer-events-auto flex h-16 shrink-0 items-center gap-2 px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
              <SidebarTrigger className="-ml-1 border border-sidebar-border bg-sidebar text-sidebar-foreground hover:bg-sidebar-accent" />
            </header>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
