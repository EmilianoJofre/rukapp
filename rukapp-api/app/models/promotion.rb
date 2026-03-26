class Promotion < ApplicationRecord
  belongs_to :restaurant

  validates :title, presence: true
  validates :discount_type, inclusion: { in: %w[percentage fixed] }
  validates :discount_value, numericality: { greater_than_or_equal_to: 0 }

  scope :active, -> { where(active: true) }
end
