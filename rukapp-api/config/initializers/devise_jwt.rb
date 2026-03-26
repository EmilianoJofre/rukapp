Devise.setup do |config|
  config.navigational_formats = []
end

Devise::JWT.configure do |config|
  config.secret = ENV.fetch("DEVISE_JWT_SECRET_KEY", Rails.application.secret_key_base)
  config.dispatch_requests = [
    ["POST", %r{^/api/v1/auth/customers/sign_in$}],
    ["POST", %r{^/api/v1/auth/restaurants/sign_in$}]
  ]
  config.revocation_requests = [
    ["DELETE", %r{^/api/v1/auth/customers/sign_out$}],
    ["DELETE", %r{^/api/v1/auth/restaurants/sign_out$}]
  ]
end
