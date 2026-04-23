import { s as supabase, h as supabaseAdmin } from './supabase_CyXHK8RW.mjs';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const settingsPath = path.join(process.cwd(), "src", "data", "site-settings.local.json");
const canUseRemoteWrites = Boolean(
  undefined                                         
);
const canUseLocalPersistence = false;
function requirePersistentWrites() {
  if (canUseRemoteWrites || canUseLocalPersistence) return;
  throw new Error(
    "Falta configurar SUPABASE_SERVICE_ROLE_KEY para guardar cambios persistentes en la web."
  );
}
function defaults() {
  return {
    whatsappNumber: "34600000000",
    contactEmail: "losmimosdeestela@gmail.com"
  };
}
async function ensureLocalStore() {
  await mkdir(path.dirname(settingsPath), { recursive: true });
  try {
    await readFile(settingsPath, "utf-8");
  } catch {
    await writeFile(settingsPath, JSON.stringify(defaults(), null, 2), "utf-8");
  }
}
async function readLocalSettings() {
  await ensureLocalStore();
  const raw = await readFile(settingsPath, "utf-8");
  const parsed = JSON.parse(raw);
  return {
    whatsappNumber: String(parsed.whatsappNumber || defaults().whatsappNumber),
    contactEmail: String(parsed.contactEmail || defaults().contactEmail)
  };
}
async function writeLocalSettings(settings) {
  await ensureLocalStore();
  await writeFile(settingsPath, JSON.stringify(settings, null, 2), "utf-8");
}
async function getSiteSettings() {
  if (!supabase) return readLocalSettings();
  const { data, error } = await supabase.from("site_settings").select("whatsapp_number, contact_email").eq("id", 1).maybeSingle();
  if (error) {
    console.error("Error fetching site settings:", error.message);
    return readLocalSettings();
  }
  if (!data) return readLocalSettings();
  return {
    whatsappNumber: String(data.whatsapp_number || defaults().whatsappNumber),
    contactEmail: String(data.contact_email || defaults().contactEmail)
  };
}
async function updateSiteSettings(updates) {
  requirePersistentWrites();
  const payload = {
    id: 1,
    whatsapp_number: String(updates.whatsappNumber || defaults().whatsappNumber).replace(
      /\s+/g,
      ""
    ),
    contact_email: String(updates.contactEmail || defaults().contactEmail).trim()
  };
  if (supabaseAdmin && canUseRemoteWrites) {
    const { data, error } = await supabaseAdmin.from("site_settings").upsert(payload, { onConflict: "id" }).select("whatsapp_number, contact_email").single();
    if (!error) {
      return {
        whatsappNumber: String(data.whatsapp_number),
        contactEmail: String(data.contact_email)
      };
    }
    console.error("Error updating site settings:", error.message);
  }
  const local = {
    whatsappNumber: String(payload.whatsapp_number),
    contactEmail: String(payload.contact_email)
  };
  await writeLocalSettings(local);
  return local;
}

export { getSiteSettings as g, updateSiteSettings as u };
