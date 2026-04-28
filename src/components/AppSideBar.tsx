import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#/components/ui/sidebar'
import { Link, useRouterState, useNavigate } from '@tanstack/react-router'
import {
  BarChart3,
  Building2,
  ClipboardList,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Shield,
  ShoppingCart,
  UserCog,
  Users,
  Warehouse,
} from 'lucide-react'

const navItems = [
  {
    to: '/app',
    label: 'Dashboard',
    icon: LayoutDashboard,
    match: (path: string) => path === '/app' || path === '/app/',
  },
  {
    to: '/app/customers',
    label: 'Kunden',
    icon: Users,
    match: (path: string) =>
      path === '/app/customers' || path.startsWith('/app/customers/'),
  },
  {
    to: '/app/partners',
    label: 'Firmen / Geschäftspartner',
    icon: Building2,
    match: (path: string) =>
      path === '/app/partners' || path.startsWith('/app/partners/'),
  },
  {
    to: '/app/projects',
    label: 'Projekte',
    icon: FolderKanban,
    match: (path: string) =>
      path === '/app/projects' || path.startsWith('/app/projects/'),
  },
  {
    to: '/app/material',
    label: 'Material-Stammdaten',
    icon: Package,
    match: (path: string) =>
      path === '/app/material' || path.startsWith('/app/material/'),
  },
  {
    to: '/app/loose-material',
    label: 'Lose Materialien / Silo',
    icon: Warehouse,
    match: (path: string) =>
      path === '/app/loose-material' ||
      path.startsWith('/app/loose-material/'),
  },
  {
    to: '/app/employees',
    label: 'Mitarbeiter & Partien',
    icon: UserCog,
    match: (path: string) =>
      path === '/app/employees' || path.startsWith('/app/employees/'),
  },
  {
    to: '/app/orders',
    label: 'Bestellungen',
    icon: ShoppingCart,
    match: (path: string) =>
      path === '/app/orders' || path.startsWith('/app/orders/'),
  },
  {
    to: '/app/daily-logs',
    label: 'Tagesprotokolle',
    icon: ClipboardList,
    match: (path: string) =>
      path === '/app/daily-logs' || path.startsWith('/app/daily-logs/'),
  },
  {
    to: '/app/analytics',
    label: 'Auswertungen & Kosten',
    icon: BarChart3,
    match: (path: string) =>
      path === '/app/analytics' || path.startsWith('/app/analytics/'),
  },
  {
    to: '/app/documents',
    label: 'Dokumente',
    icon: FileText,
    match: (path: string) =>
      path === '/app/documents' || path.startsWith('/app/documents/'),
  },
  {
    to: '/app/settings',
    label: 'Einstellungen',
    icon: Settings,
    match: (path: string) =>
      path === '/app/settings' || path.startsWith('/app/settings/'),
  },
  {
    to: '/app/admin',
    label: 'Administration',
    icon: Shield,
    match: (path: string) =>
      path === '/app/admin' || path.startsWith('/app/admin/'),
  },
] as const

export function AppSidebar() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  })
  const navigate = useNavigate()

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="border-b border-sidebar-border px-2 py-3">
        <div className="flex flex-col gap-0.5 px-2 group-data-[collapsible=icon]:hidden">
          <span className="text-sm font-semibold tracking-tight">
            Scherz Bau
          </span>
          <span className="text-muted-foreground text-xs">
            Unternehmenssystem
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = item.match(pathname)
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.label}
                      render={<Link to={item.to} />}
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              variant="outline"
              className="text-sidebar-foreground"
              onClick={() => {
                void navigate({ to: '/' })
              }}
            >
              <LogOut />
              <span>Abmelden</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
