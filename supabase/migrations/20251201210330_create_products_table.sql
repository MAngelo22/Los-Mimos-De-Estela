/*
  # Create products table

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `title` (text) - Product name
      - `price` (numeric) - Product price
      - `image` (text) - Product image URL
      - `description` (text) - Product description
      - `created_at` (timestamp) - When product was added
      - `updated_at` (timestamp) - When product was last updated

  2. Security
    - Enable RLS on `products` table
    - Public read access for all users to view products
    - Admin-only access for create, update, delete operations (via app-level checks)
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  price numeric NOT NULL,
  image text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- Insert existing products
INSERT INTO products (title, price, image, description) VALUES
  ('Pendientes de Luna', 15.99, 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=400', 'Delicados pendientes artesanales con diseño de luna creciente'),
  ('Llavero Personalizado', 12.99, 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=400', 'Llavero hecho a mano con tu nombre o mensaje especial'),
  ('Collar Bohemio', 24.99, 'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=400', 'Collar artesanal con piedras naturales y diseño único'),
  ('Pulsera Trenzada', 18.99, 'https://images.pexels.com/photos/1191533/pexels-photo-1191533.jpeg?auto=compress&cs=tinysrgb&w=400', 'Pulsera artesanal trenzada con hilos de colores'),
  ('Pendientes de Flor', 16.99, 'https://images.pexels.com/photos/1191534/pexels-photo-1191534.jpeg?auto=compress&cs=tinysrgb&w=400', 'Elegantes pendientes con diseño floral'),
  ('Llavero Macramé', 14.99, 'https://images.pexels.com/photos/1191535/pexels-photo-1191535.jpeg?auto=compress&cs=tinysrgb&w=400', 'Llavero decorativo en macramé con cuentas de madera');
