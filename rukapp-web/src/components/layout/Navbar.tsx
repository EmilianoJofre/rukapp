import { Link, NavLink } from "react-router-dom"
import { ShoppingCart, User, Menu } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { useAuthStore } from "@/store/authStore"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const itemCount = useCartStore((s) => s.itemCount())
  const isLoggedIn = useAuthStore((s) => s.isCustomerLoggedIn())

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-primary-500">
            Rukapp
          </span>
        </Link>

        {/* Nav central (desktop) */}
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink
            to="/restaurants"
            className={({ isActive }) =>
              cn(
                "text-sm font-medium transition-colors hover:text-primary-500",
                isActive ? "text-primary-500" : "text-neutral-700"
              )
            }
          >
            Restaurantes
          </NavLink>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          {/* Carrito */}
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon" aria-label="Carrito">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Auth */}
          {isLoggedIn ? (
            <Link to="/account/profile">
              <Button variant="ghost" size="icon" aria-label="Mi cuenta">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button variant="outline" size="sm">
                Ingresar
              </Button>
            </Link>
          )}

          {/* Mobile menu */}
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menú">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
