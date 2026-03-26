class CreateProducts < ActiveRecord::Migration[7.1]
  def change
    create_table :products do |t|
      t.references :restaurant, null: false, foreign_key: true
      t.references :category,   null: false, foreign_key: true

      t.string  :name,        null: false
      t.text    :description
      t.integer :price,       null: false, default: 0
      t.string  :status,      null: false, default: "active"
      t.integer :position,    null: false, default: 0

      t.timestamps
    end

    add_index :products, :status
    add_index :products, %i[restaurant_id category_id position]
  end
end
