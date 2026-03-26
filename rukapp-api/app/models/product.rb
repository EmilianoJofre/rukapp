class Product < ApplicationRecord
  belongs_to :restaurant
  belongs_to :category
  has_one_attached :image
  has_many :order_items, dependent: :nullify

  validates :name, presence: true
  validates :price, numericality: { greater_than_or_equal_to: 0 }
  validates :status, inclusion: { in: %w[active inactive] }

  scope :active, -> { where(status: "active") }
  default_scope { order(:position) }
end
