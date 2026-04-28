import { AppSidebar } from '#/components/AppSideBar'
import ThemeToggle from '#/components/ThemeToggle'
import { Separator } from '#/components/ui/separator'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '#/components/ui/sidebar'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <main className="flex-1">
          <header className="flex h-16 shrink-0 items-center gap-3 border-b px-4 py-3">
            <SidebarTrigger className="shrink-0" />
            <div className="ml-auto flex shrink-0 flex-row items-center gap-x-2">
              <ThemeToggle />
            </div>
          </header>

          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="px-4 mb-6 bg-background">
                <Outlet />
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
