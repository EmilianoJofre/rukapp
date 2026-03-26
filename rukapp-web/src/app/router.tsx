import { createBrowserRouter } from "react-router-dom"
import { PublicLayout } from "@/components/layout/PublicLayout"
import { DashboardLayout } from "@/components/layout/DashboardLayout"

// Páginas públicas
import { HomePage } from "@/features/discovery/pages/HomePage"
import { RestaurantsPage } from "@/features/discovery/pages/RestaurantsPage"
import { RestaurantPage } from "@/features/restaurant/pages/RestaurantPage"
import { CartPage } from "@/features/cart/pages/CartPage"
import { CheckoutPage } from "@/features/checkout/pages/CheckoutPage"
import { OrderConfirmationPage } from "@/features/orders/pages/OrderConfirmationPage"

// Auth cliente
import { LoginPage } from "@/features/auth/pages/LoginPage"
import { RegisterPage } from "@/features/auth/pages/RegisterPage"

// Cuenta cliente
import { AccountOrdersPage } from "@/features/orders/pages/AccountOrdersPage"

// Dashboard restaurante
import { DashboardLoginPage } from "@/features/dashboard/pages/DashboardLoginPage"
import { DashboardHomePage } from "@/features/dashboard/pages/DashboardHomePage"
import { DashboardOrdersPage } from "@/features/dashboard/orders/DashboardOrdersPage"
import { DashboardProductsPage } from "@/features/dashboard/products/DashboardProductsPage"
import { DashboardPromotionsPage } from "@/features/dashboard/promotions/DashboardPromotionsPage"
import { DashboardSettingsPage } from "@/features/dashboard/settings/DashboardSettingsPage"

export const router = createBrowserRouter([
  // ─── Zona pública ─────────────────────────────────────────────────────────
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/restaurants", element: <RestaurantsPage /> },
      { path: "/restaurants/:slug", element: <RestaurantPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/checkout", element: <CheckoutPage /> },
      { path: "/orders/:id/confirmation", element: <OrderConfirmationPage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/account/orders", element: <AccountOrdersPage /> },
    ],
  },

  // ─── Login del panel (sin layout de sidebar) ───────────────────────────────
  { path: "/dashboard/login", element: <DashboardLoginPage /> },

  // ─── Panel restaurante ────────────────────────────────────────────────────
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardHomePage /> },
      { path: "orders", element: <DashboardOrdersPage /> },
      { path: "products", element: <DashboardProductsPage /> },
      { path: "promotions", element: <DashboardPromotionsPage /> },
      { path: "settings", element: <DashboardSettingsPage /> },
    ],
  },
])
