class Restaurant < ApplicationRecord
  belongs_to :restaurant_owner
  has_many :categories, dependent: :destroy
  has_many :products, dependent: :destroy
  has_many :promotions, dependent: :destroy
  has_many :orders, dependent: :nullify
  has_one_attached :logo
  has_one_attached :cover

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :address, presence: true
  validates :status, inclusion: { in: %w[pending active suspended] }

  scope :active, -> { where(status: "active") }

  before_validation :generate_slug, on: :create

  private

  def generate_slug
    return if slug.present?
    base = name.to_s.downcase.gsub(/[^a-z0-9\s]/, "").gsub(/\s+/, "-")
    self.slug = base
    # Garantizar unicidad
    counter = 1
    while Restaurant.where(slug:).exists?
      self.slug = "#{base}-#{counter}"
      counter += 1
    end
  end
end
