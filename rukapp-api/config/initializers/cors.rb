Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins(
      "http://localhost:5173",   # rukapp-web dev (Vite)
      "http://localhost:3001",   # alternativa local
      ENV.fetch("FRONTEND_URL", "")
    )

    resource "*",
      headers: :any,
      methods: %i[get post put patch delete options head],
      expose: %w[Authorization],
      max_age: 600
  end
end
