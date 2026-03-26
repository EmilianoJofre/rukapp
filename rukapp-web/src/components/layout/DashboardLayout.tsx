import { Outlet, NavLink, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  Tag,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react"
import { useAuthStore } from "@/store/authStore"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Panel" },
  { to: "/dashboard/orders", icon: ShoppingBag, label: "Pedidos" },
  { to: "/dashboard/products", icon: UtensilsCrossed, label: "Productos" },
  { to: "/dashboard/promotions", icon: Tag, label: "Promociones" },
  { to: "/dashboard/settings", icon: Settings, label: "Configuración" },
]

export function DashboardLayout() {
  const navigate = useNavigate()
  const { owner, clearOwnerSession } = useAuthStore()

  const handleLogout = () => {
    clearOwnerSession()
    navigate("/dashboard/login")
  }

  return (
    <div className="flex min-h-screen bg-neutral-50">
      {/* Sidebar */}
      <aside className="flex w-64 flex-col border-r border-sidebar-border bg-sidebar">
        {/* Header del sidebar */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-5">
          <span className="text-lg font-bold text-white">Rukapp</span>
          <ChevronRight className="h-4 w-4 text-neutral-400" />
          <span className="text-sm text-neutral-400">Panel</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 p-3 pt-4">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-white"
                    : "text-neutral-400 hover:bg-sidebar-accent hover:text-white"
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer del sidebar */}
        <div className="border-t border-sidebar-border p-3">
          {owner && (
            <p className="mb-2 truncate px-3 text-xs text-neutral-500">
              {owner.name}
            </p>
          )}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-400 transition-colors hover:bg-sidebar-accent hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <div className="flex flex-1 flex-col">
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
