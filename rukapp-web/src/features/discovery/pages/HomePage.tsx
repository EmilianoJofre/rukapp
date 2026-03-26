import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin } from "lucide-react"

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-600">
              <MapPin className="h-3.5 w-3.5" />
              Villarrica, Chile
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
              Tu comida favorita,{" "}
              <span className="text-primary-500">en tu puerta</span>
            </h1>
            <p className="mb-8 text-lg text-neutral-600">
              Los mejores restaurantes de Villarrica, a un clic de distancia.
            </p>
            <Link to="/restaurants">
              <Button size="lg" className="gap-2">
                Explorar restaurantes
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Restaurantes destacados (placeholder) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-bold text-neutral-900">
            Restaurantes populares
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-xl bg-neutral-100"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
