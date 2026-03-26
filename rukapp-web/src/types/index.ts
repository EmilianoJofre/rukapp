// ─── Usuarios ───────────────────────────────────────────────────────────────

export interface Customer {
  id: number
  name: string
  email: string
  phone?: string
}

export interface RestaurantOwner {
  id: number
  name: string
  email: string
}

// ─── Restaurante ─────────────────────────────────────────────────────────────

export type RestaurantStatus = "pending" | "active" | "suspended"

export interface Restaurant {
  id: number
  slug: string
  name: string
  description?: string
  address: string
  phone?: string
  logo_url?: string
  cover_url?: string
  status: RestaurantStatus
  delivery_time_min?: number   // minutos estimados
  minimum_order?: number        // monto mínimo en CLP
  categories: Category[]
}

// ─── Catálogo ────────────────────────────────────────────────────────────────

export interface Category {
  id: number
  name: string
  position: number
}

export type ProductStatus = "active" | "inactive"

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  image_url?: string
  status: ProductStatus
  category: Category
}

// ─── Carrito ─────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product
  quantity: number
  notes?: string
}

export interface Cart {
  restaurant_id: number | null
  items: CartItem[]
}

// ─── Pedido ──────────────────────────────────────────────────────────────────

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "delivered"
  | "cancelled"

export type PaymentMethod = "cash" | "transfer"

export interface OrderItem {
  id: number
  product: Product
  quantity: number
  unit_price: number
  notes?: string
}

export interface Order {
  id: number
  code: string
  status: OrderStatus
  payment_method: PaymentMethod
  delivery_address: string
  customer_name: string
  customer_phone: string
  subtotal: number
  total: number
  items: OrderItem[]
  restaurant: Pick<Restaurant, "id" | "name" | "slug">
  created_at: string
}

// ─── Promociones ─────────────────────────────────────────────────────────────

export type DiscountType = "percentage" | "fixed"

export interface Promotion {
  id: number
  title: string
  description?: string
  discount_type: DiscountType
  discount_value: number
  active: boolean
  starts_at?: string
  ends_at?: string
}

// ─── Helpers API ─────────────────────────────────────────────────────────────

export interface ApiError {
  error?: string
  errors?: string[]
}

export interface PaginationMeta {
  current_page: number
  total_pages: number
  total_count: number
  per_page: number
}
