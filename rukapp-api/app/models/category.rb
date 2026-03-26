class Category < ApplicationRecord
  belongs_to :restaurant
  has_many :products, dependent: :nullify

  validates :name, presence: true
  validates :position, numericality: { greater_than_or_equal_to: 0 }

  default_scope { order(:position) }
end
