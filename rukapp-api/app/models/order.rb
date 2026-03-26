class Order < ApplicationRecord
  belongs_to :restaurant
  belongs_to :user, optional: true
  has_many :order_items, dependent: :destroy
  has_many :products, through: :order_items

  STATUSES = %w[pending confirmed preparing ready delivered cancelled].freeze
  PAYMENT_METHODS = %w[cash transfer].freeze

  validates :code, presence: true, uniqueness: true
  validates :status, inclusion: { in: STATUSES }
  validates :payment_method, inclusion: { in: PAYMENT_METHODS }
  validates :delivery_address, :customer_name, :customer_phone, presence: true

  before_validation :generate_code, on: :create

  scope :active, -> { where.not(status: %w[delivered cancelled]) }

  private

  def generate_code
    self.code ||= "RK-#{SecureRandom.hex(4).upcase}"
  end
end
