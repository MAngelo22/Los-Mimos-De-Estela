/*
  # Add category to products table

  1. Changes
    - Add `category` column to products table
    - Set default category to 'Otros'
    - Update existing products with appropriate categories
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'category'
  ) THEN
    ALTER TABLE products ADD COLUMN category text DEFAULT 'Otros';
  END IF;
END $$;

UPDATE products SET category = 'Pendientes' WHERE title LIKE '%Pendiente%';
UPDATE products SET category = 'Collares' WHERE title LIKE '%Collar%';
UPDATE products SET category = 'Pulseras' WHERE title LIKE '%Pulsera%';
UPDATE products SET category = 'Llaveros' WHERE title LIKE '%Llavero%';
