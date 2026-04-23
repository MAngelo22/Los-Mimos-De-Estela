/*
  # Create site settings table

  Stores editable contact channels (WhatsApp + email) used by public pages.
*/

CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY,
  whatsapp_number text NOT NULL,
  contact_email text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_settings_singleton CHECK (id = 1)
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view site settings" ON site_settings;
CREATE POLICY "Anyone can view site settings"
  ON site_settings FOR SELECT
  TO public
  USING (true);

DROP POLICY IF EXISTS "Only authenticated users can change site settings" ON site_settings;
CREATE POLICY "Only authenticated users can change site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO site_settings (id, whatsapp_number, contact_email)
VALUES (1, '34600000000', 'losmimosdeestela@gmail.com')
ON CONFLICT (id) DO NOTHING;
