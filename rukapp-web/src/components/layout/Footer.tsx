import { Link } from "react-router-dom"

export function Footer() {
  return (
    <footer className="border-t border-border bg-neutral-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm font-bold text-primary-500">Rukapp</span>
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Rukapp — Villarrica, Chile
          </p>
          <div className="flex gap-4">
            <Link to="/dashboard/login" className="text-xs text-neutral-500 hover:text-primary-500">
              Soy restaurante
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
