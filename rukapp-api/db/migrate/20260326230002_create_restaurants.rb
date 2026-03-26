class CreateRestaurants < ActiveRecord::Migration[7.1]
  def change
    create_table :restaurants do |t|
      t.references :restaurant_owner, null: false, foreign_key: true

      t.string  :name,           null: false
      t.string  :slug,           null: false
      t.text    :description
      t.string  :address,        null: false
      t.string  :phone
      t.string  :status,         null: false, default: "pending"
      t.integer :delivery_time_min
      t.integer :minimum_order,  default: 0

      t.timestamps
    end

    add_index :restaurants, :slug, unique: true
    add_index :restaurants, :status
  end
end
