Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      # Auth clientes
      devise_for :users,
        path: "auth/customers",
        controllers: {
          sessions:      "api/v1/auth/customers/sessions",
          registrations: "api/v1/auth/customers/registrations"
        }

      # Auth restaurantes
      devise_for :restaurant_owners,
        path: "auth/restaurants",
        controllers: {
          sessions:      "api/v1/auth/restaurants/sessions",
          registrations: "api/v1/auth/restaurants/registrations"
        }

      # Pública: exploración
      resources :restaurants, only: %i[index show], param: :slug do
        resources :products, only: %i[index], module: :restaurants
      end

      # Pedidos (cliente)
      resources :orders, only: %i[create show] do
        member do
          get :confirmation
        end
      end

      # Cuenta del cliente (autenticado)
      namespace :account do
        resource :profile, only: %i[show update]
        resources :orders, only: %i[index show]
      end

      # Panel del restaurante (autenticado como restaurant_owner)
      namespace :dashboard do
        resources :restaurants do
          resources :products, except: %i[new edit]
          resources :promotions, except: %i[new edit]
          resources :orders, only: %i[index show update]
          resource  :settings, only: %i[show update]
        end
      end
    end
  end
end
