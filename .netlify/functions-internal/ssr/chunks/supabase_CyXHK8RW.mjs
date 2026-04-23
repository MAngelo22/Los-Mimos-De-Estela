import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const supabaseUrl = "https://tqmospycbvnxlhulbynh.supabase.co";
const supabaseAnonKey = "sb_publishable_vpoB0pDCmpFxo8f4c4f_VA_t1x-7Lvs";
const supabaseServiceRoleKey = undefined                                         ;
const productImagesBucket = "product-images";
const isSupabaseConfigured = Boolean(supabaseAnonKey);
const canUseRemoteWrites = Boolean(isSupabaseConfigured && supabaseServiceRoleKey);
const canUseLocalPersistence = false;
const localProductsPath = path.join(process.cwd(), "src", "data", "products.local.json");
const localProductGroupsPath = path.join(
  process.cwd(),
  "src",
  "data",
  "product-groups.local.json"
);
const defaultProductGroups = ["Pendientes", "Collares", "Pulseras", "Llaveros", "Otros"];
let productImagesBucketReady = false;
const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
const supabaseAdmin = isSupabaseConfigured && (supabaseAnonKey) ? createClient(supabaseUrl, supabaseAnonKey) : null;
function requirePersistentWrites() {
  if (canUseRemoteWrites || canUseLocalPersistence) return;
  throw new Error(
    "Falta configurar SUPABASE_SERVICE_ROLE_KEY para guardar cambios persistentes en la web."
  );
}
function normalizeGroupName(name) {
  return String(name ?? "").trim().replace(/\s+/g, " ");
}
function groupKey(name) {
  return normalizeGroupName(name).toLocaleLowerCase("es-ES");
}
function uniqueGroupNames(names) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const name of names) {
    const normalized = normalizeGroupName(name);
    if (!normalized) continue;
    const key = groupKey(normalized);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(normalized);
  }
  return result;
}
function hasGroup(groups, name) {
  const key = groupKey(name);
  return groups.some((group) => groupKey(group) === key);
}
function normalizeCategory(category) {
  return normalizeGroupName(category) || "Otros";
}
async function ensureLocalJsonFile(filePath, fallbackValue) {
  await mkdir(path.dirname(filePath), { recursive: true });
  try {
    await readFile(filePath, "utf-8");
  } catch {
    await writeFile(filePath, fallbackValue, "utf-8");
  }
}
async function ensureLocalProductsStore() {
  await ensureLocalJsonFile(localProductsPath, "[]");
}
async function ensureLocalProductGroupsStore() {
  await ensureLocalJsonFile(
    localProductGroupsPath,
    JSON.stringify(defaultProductGroups, null, 2)
  );
}
async function readLocalProducts() {
  await ensureLocalProductsStore();
  const raw = await readFile(localProductsPath, "utf-8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}
async function writeLocalProducts(products) {
  await ensureLocalProductsStore();
  await writeFile(localProductsPath, JSON.stringify(products, null, 2), "utf-8");
}
async function readLocalProductGroups() {
  await ensureLocalProductGroupsStore();
  const raw = await readFile(localProductGroupsPath, "utf-8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? uniqueGroupNames(parsed.map((item) => String(item))) : [];
}
async function writeLocalProductGroups(groups) {
  await ensureLocalProductGroupsStore();
  await writeFile(
    localProductGroupsPath,
    JSON.stringify(uniqueGroupNames(groups), null, 2),
    "utf-8"
  );
}
async function ensureCategoryGroupExists(category) {
  const normalized = normalizeCategory(category);
  const groups = await getProductGroups();
  if (hasGroup(groups, normalized)) {
    return groups.find((group) => groupKey(group) === groupKey(normalized)) || normalized;
  }
  try {
    await addProductGroup(normalized);
  } catch (error) {
    if (!(error instanceof Error) || !/ya existe/i.test(error.message)) {
      throw error;
    }
  }
  return normalized;
}
async function getProducts() {
  if (supabase) {
    const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (!error) {
      return (data || []).map((product) => ({
        ...product,
        category: normalizeCategory(product.category)
      }));
    }
    console.error("Error fetching products:", error.message);
  }
  const local = await readLocalProducts();
  return local.map((product) => ({
    ...product,
    category: normalizeCategory(product.category)
  })).sort((a, b) => b.created_at.localeCompare(a.created_at));
}
async function getProductGroups() {
  let groups = null;
  if (supabase) {
    const { data, error } = await supabase.from("product_groups").select("name").order("created_at", { ascending: true });
    if (!error) {
      groups = (data || []).map((group) => normalizeGroupName(group.name));
    } else {
      console.error("Error fetching product groups:", error.message);
    }
  }
  if (groups === null) {
    groups = await readLocalProductGroups();
  }
  const products = await getProducts();
  return uniqueGroupNames([
    ...groups,
    ...products.map((product) => normalizeCategory(product.category))
  ]);
}
async function addProductGroup(name) {
  requirePersistentWrites();
  const normalized = normalizeGroupName(name);
  if (!normalized) {
    throw new Error("El nombre del grupo es obligatorio.");
  }
  const existingGroups = await getProductGroups();
  if (hasGroup(existingGroups, normalized)) {
    throw new Error("Ese grupo ya existe.");
  }
  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin.from("product_groups").insert({
      name: normalized
    });
    if (!error) {
      return normalized;
    }
    console.error("Error adding product group:", error.message);
  }
  const localGroups = await readLocalProductGroups();
  localGroups.push(normalized);
  await writeLocalProductGroups(localGroups);
  return normalized;
}
async function deleteProductGroup(name) {
  requirePersistentWrites();
  const normalized = normalizeGroupName(name);
  if (!normalized) return false;
  const products = await getProducts();
  const isUsed = products.some(
    (product) => groupKey(product.category) === groupKey(normalized)
  );
  if (isUsed) {
    throw new Error(
      "No puedes eliminar un grupo que todavia tiene productos asociados."
    );
  }
  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin.from("product_groups").delete().eq("name", normalized);
    if (!error) {
      return true;
    }
    console.error("Error deleting product group:", error.message);
  }
  const localGroups = await readLocalProductGroups();
  const nextGroups = localGroups.filter(
    (group) => groupKey(group) !== groupKey(normalized)
  );
  if (nextGroups.length === localGroups.length) return false;
  await writeLocalProductGroups(nextGroups);
  return true;
}
async function addProduct(product) {
  requirePersistentWrites();
  const payload = {
    ...product,
    category: await ensureCategoryGroupExists(product.category)
  };
  if (canUseRemoteWrites && supabaseAdmin) {
    const { data, error } = await supabaseAdmin.from("products").insert([payload]).select().single();
    if (!error) {
      return {
        ...data,
        category: normalizeCategory(data.category)
      };
    }
    console.error("Error adding product:", error.message);
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const localProduct = {
    id: randomUUID(),
    title: payload.title,
    price: Number(payload.price),
    image: payload.image,
    description: payload.description,
    category: payload.category,
    created_at: now,
    updated_at: now
  };
  const products = await readLocalProducts();
  products.unshift(localProduct);
  await writeLocalProducts(products);
  return localProduct;
}
async function updateProduct(id, updates) {
  requirePersistentWrites();
  const nextCategory = updates.category !== void 0 ? await ensureCategoryGroupExists(updates.category) : void 0;
  const normalizedUpdates = {
    ...updates,
    category: nextCategory,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (canUseRemoteWrites && supabaseAdmin) {
    const { data, error } = await supabaseAdmin.from("products").update(normalizedUpdates).eq("id", id).select().single();
    if (!error) {
      return {
        ...data,
        category: normalizeCategory(data.category)
      };
    }
    console.error("Error updating product:", error.message);
  }
  const products = await readLocalProducts();
  const index = products.findIndex((item) => item.id === id);
  if (index < 0) return null;
  const current = products[index];
  const next = {
    ...current,
    ...updates,
    price: updates.price !== void 0 ? Number(updates.price) : current.price,
    category: nextCategory ?? current.category,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  products[index] = next;
  await writeLocalProducts(products);
  return next;
}
async function deleteProduct(id) {
  requirePersistentWrites();
  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin.from("products").delete().eq("id", id);
    if (!error) return true;
    console.error("Error deleting product:", error.message);
  }
  const products = await readLocalProducts();
  const next = products.filter((item) => item.id !== id);
  if (next.length === products.length) return false;
  await writeLocalProducts(next);
  return true;
}
async function ensureProductImagesBucket() {
  if (productImagesBucketReady) return;
  requirePersistentWrites();
  if (!supabaseAdmin || !canUseRemoteWrites) {
    throw new Error("La subida de imagenes requiere Supabase configurado en el servidor.");
  }
  const { data, error } = await supabaseAdmin.storage.listBuckets();
  if (error) throw error;
  const bucketExists = data.some((bucket) => bucket.name === productImagesBucket);
  if (!bucketExists) {
    const { error: createError } = await supabaseAdmin.storage.createBucket(
      productImagesBucket,
      {
        public: true,
        fileSizeLimit: "5MB"
      }
    );
    if (createError && !/already exists/i.test(createError.message)) {
      throw createError;
    }
  }
  productImagesBucketReady = true;
}
function getFileExtension(fileName, mimeType) {
  const fileExtension = path.extname(fileName).toLowerCase();
  if (fileExtension) return fileExtension;
  if (mimeType === "image/png") return ".png";
  if (mimeType === "image/webp") return ".webp";
  if (mimeType === "image/gif") return ".gif";
  return ".jpg";
}
async function uploadProductImage(file) {
  requirePersistentWrites();
  if (!file.type.startsWith("image/")) {
    throw new Error("El archivo debe ser una imagen valida.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("La imagen no puede superar los 5 MB.");
  }
  await ensureProductImagesBucket();
  if (!supabaseAdmin) {
    throw new Error("La subida de imagenes no esta disponible.");
  }
  const extension = getFileExtension(file.name, file.type);
  const filePath = `products/${randomUUID()}${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabaseAdmin.storage.from(productImagesBucket).upload(filePath, buffer, {
    contentType: file.type,
    upsert: false
  });
  if (error) throw error;
  const { data } = supabaseAdmin.storage.from(productImagesBucket).getPublicUrl(filePath);
  return data.publicUrl;
}

export { addProductGroup as a, updateProduct as b, deleteProduct as c, deleteProductGroup as d, getProducts as e, addProduct as f, getProductGroups as g, supabaseAdmin as h, supabase as s, uploadProductImage as u };
