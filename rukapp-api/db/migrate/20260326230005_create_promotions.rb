class CreatePromotions < ActiveRecord::Migration[7.1]
  def change
    create_table :promotions do |t|
      t.references :restaurant, null: false, foreign_key: true

      t.string  :title,          null: false
      t.text    :description
      t.string  :discount_type,  null: false, default: "percentage"
      t.integer :discount_value, null: false, default: 0
      t.boolean :active,         null: false, default: true
      t.datetime :starts_at
      t.datetime :ends_at

      t.timestamps
    end
  end
end
