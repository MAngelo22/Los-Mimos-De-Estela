/*
  # Create product groups table

  Stores editable product groups/categories managed from the admin panel.
*/

CREATE TABLE IF NOT EXISTS product_groups (
  name text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE product_groups ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view product groups" ON product_groups;
CREATE POLICY "Anyone can view product groups"
  ON product_groups FOR SELECT
  TO public
  USING (true);

DROP POLICY IF EXISTS "Only authenticated users can change product groups" ON product_groups;
CREATE POLICY "Only authenticated users can change product groups"
  ON product_groups FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO product_groups (name)
VALUES ('Pendientes'), ('Collares'), ('Pulseras'), ('Llaveros'), ('Otros')
ON CONFLICT (name) DO NOTHING;
