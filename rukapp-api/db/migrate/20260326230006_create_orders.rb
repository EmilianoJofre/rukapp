class CreateOrders < ActiveRecord::Migration[7.1]
  def change
    create_table :orders do |t|
      t.references :restaurant, null: false, foreign_key: true
      t.references :user,       null: true,  foreign_key: true  # null para pedidos de invitados

      t.string  :code,              null: false
      t.string  :status,            null: false, default: "pending"
      t.string  :payment_method,    null: false, default: "cash"
      t.string  :delivery_address,  null: false
      t.string  :customer_name,     null: false
      t.string  :customer_phone,    null: false
      t.string  :customer_email
      t.integer :subtotal,          null: false, default: 0
      t.integer :total,             null: false, default: 0
      t.text    :notes

      t.timestamps
    end

    add_index :orders, :code, unique: true
    add_index :orders, :status
    add_index :orders, %i[restaurant_id status]
  end
end
