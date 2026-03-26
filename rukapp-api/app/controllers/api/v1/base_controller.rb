module Api
  module V1
    class BaseController < ApplicationController
      before_action :set_default_format

      private

      def set_default_format
        request.format = :json
      end

      def render_error(message, status: :unprocessable_entity)
        render json: { error: message }, status: status
      end

      def render_errors(errors, status: :unprocessable_entity)
        render json: { errors: errors }, status: status
      end
    end
  end
end
