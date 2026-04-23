import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;
const productImagesBucket =
  import.meta.env.SUPABASE_PRODUCT_IMAGES_BUCKET || 'product-images';
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const canUseRemoteWrites = Boolean(isSupabaseConfigured && supabaseServiceRoleKey);
const canUseLocalPersistence = import.meta.env.DEV;
const localProductsPath = path.join(process.cwd(), 'src', 'data', 'products.local.json');
const localProductGroupsPath = path.join(
  process.cwd(),
  'src',
  'data',
  'product-groups.local.json'
);
const defaultProductGroups = ['Pendientes', 'Collares', 'Pulseras', 'Llaveros', 'Otros'];
let productImagesBucketReady = false;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const supabaseAdmin =
  isSupabaseConfigured && (supabaseServiceRoleKey || supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseServiceRoleKey || supabaseAnonKey)
    : null;

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  created_at: string;
  updated_at: string;
}

function requirePersistentWrites() {
  if (canUseRemoteWrites || canUseLocalPersistence) return;
  throw new Error(
    'Falta configurar SUPABASE_SERVICE_ROLE_KEY para guardar cambios persistentes en la web.'
  );
}

function normalizeGroupName(name?: string) {
  return String(name ?? '').trim().replace(/\s+/g, ' ');
}

function groupKey(name: string) {
  return normalizeGroupName(name).toLocaleLowerCase('es-ES');
}

function uniqueGroupNames(names: string[]) {
  const seen = new Set<string>();
  const result: string[] = [];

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

function hasGroup(groups: string[], name: string) {
  const key = groupKey(name);
  return groups.some((group) => groupKey(group) === key);
}

function normalizeCategory(category?: string) {
  return normalizeGroupName(category) || 'Otros';
}

async function ensureLocalJsonFile(filePath: string, fallbackValue: string) {
  await mkdir(path.dirname(filePath), { recursive: true });
  try {
    await readFile(filePath, 'utf-8');
  } catch {
    await writeFile(filePath, fallbackValue, 'utf-8');
  }
}

async function ensureLocalProductsStore() {
  await ensureLocalJsonFile(localProductsPath, '[]');
}

async function ensureLocalProductGroupsStore() {
  await ensureLocalJsonFile(
    localProductGroupsPath,
    JSON.stringify(defaultProductGroups, null, 2)
  );
}

async function readLocalProducts(): Promise<Product[]> {
  await ensureLocalProductsStore();
  const raw = await readFile(localProductsPath, 'utf-8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeLocalProducts(products: Product[]) {
  await ensureLocalProductsStore();
  await writeFile(localProductsPath, JSON.stringify(products, null, 2), 'utf-8');
}

async function readLocalProductGroups(): Promise<string[]> {
  await ensureLocalProductGroupsStore();
  const raw = await readFile(localProductGroupsPath, 'utf-8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? uniqueGroupNames(parsed.map((item) => String(item))) : [];
}

async function writeLocalProductGroups(groups: string[]) {
  await ensureLocalProductGroupsStore();
  await writeFile(
    localProductGroupsPath,
    JSON.stringify(uniqueGroupNames(groups), null, 2),
    'utf-8'
  );
}

async function ensureCategoryGroupExists(category: string) {
  const normalized = normalizeCategory(category);
  const groups = await getProductGroups();

  if (hasGroup(groups, normalized)) {
    return groups.find((group) => groupKey(group) === groupKey(normalized)) || normalized;
  }

  try {
    await addProductGroup(normalized);
  } catch (error) {
    if (
      !(error instanceof Error) ||
      !/ya existe/i.test(error.message)
    ) {
      throw error;
    }
  }

  return normalized;
}

export async function getProducts(): Promise<Product[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      return (data || []).map((product) => ({
        ...product,
        category: normalizeCategory(product.category),
      }));
    }

    console.error('Error fetching products:', error.message);
  }

  const local = await readLocalProducts();
  return local
    .map((product) => ({
      ...product,
      category: normalizeCategory(product.category),
    }))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function getProductGroups(): Promise<string[]> {
  let groups: string[] | null = null;

  if (supabase) {
    const { data, error } = await supabase
      .from('product_groups')
      .select('name')
      .order('created_at', { ascending: true });

    if (!error) {
      groups = (data || []).map((group) => normalizeGroupName(group.name));
    } else {
      console.error('Error fetching product groups:', error.message);
    }
  }

  if (groups === null) {
    groups = await readLocalProductGroups();
  }

  const products = await getProducts();
  return uniqueGroupNames([
    ...groups,
    ...products.map((product) => normalizeCategory(product.category)),
  ]);
}

export async function addProductGroup(name: string): Promise<string> {
  requirePersistentWrites();

  const normalized = normalizeGroupName(name);
  if (!normalized) {
    throw new Error('El nombre del grupo es obligatorio.');
  }

  const existingGroups = await getProductGroups();
  if (hasGroup(existingGroups, normalized)) {
    throw new Error('Ese grupo ya existe.');
  }

  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin.from('product_groups').insert({
      name: normalized,
    });

    if (!error) {
      if (canUseLocalPersistence) {
        await writeLocalProductGroups([...existingGroups, normalized]);
      }
      return normalized;
    }

    console.error('Error adding product group:', error.message);
  }

  const localGroups = await readLocalProductGroups();
  localGroups.push(normalized);
  await writeLocalProductGroups(localGroups);
  return normalized;
}

export async function deleteProductGroup(name: string): Promise<boolean> {
  requirePersistentWrites();

  const normalized = normalizeGroupName(name);
  if (!normalized) return false;

  const products = await getProducts();
  const isUsed = products.some(
    (product) => groupKey(product.category) === groupKey(normalized)
  );

  if (isUsed) {
    throw new Error(
      'No puedes eliminar un grupo que todavia tiene productos asociados.'
    );
  }

  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin
      .from('product_groups')
      .delete()
      .eq('name', normalized);

    if (!error) {
      if (canUseLocalPersistence) {
        const localGroups = await readLocalProductGroups();
        await writeLocalProductGroups(
          localGroups.filter((group) => groupKey(group) !== groupKey(normalized))
        );
      }
      return true;
    }

    console.error('Error deleting product group:', error.message);
  }

  const localGroups = await readLocalProductGroups();
  const nextGroups = localGroups.filter(
    (group) => groupKey(group) !== groupKey(normalized)
  );

  if (nextGroups.length === localGroups.length) return false;

  await writeLocalProductGroups(nextGroups);
  return true;
}

export async function addProduct(
  product: Omit<Product, 'id' | 'created_at' | 'updated_at'>
): Promise<Product | null> {
  requirePersistentWrites();

  const payload = {
    ...product,
    category: await ensureCategoryGroupExists(product.category),
  };

  if (canUseRemoteWrites && supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from('products')
      .insert([payload])
      .select()
      .single();

    if (!error) {
      return {
        ...data,
        category: normalizeCategory(data.category),
      };
    }

    console.error('Error adding product:', error.message);
  }

  const now = new Date().toISOString();
  const localProduct: Product = {
    id: randomUUID(),
    title: payload.title,
    price: Number(payload.price),
    image: payload.image,
    description: payload.description,
    category: payload.category,
    created_at: now,
    updated_at: now,
  };
  const products = await readLocalProducts();
  products.unshift(localProduct);
  await writeLocalProducts(products);
  return localProduct;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>
): Promise<Product | null> {
  requirePersistentWrites();

  const nextCategory =
    updates.category !== undefined
      ? await ensureCategoryGroupExists(updates.category)
      : undefined;

  const normalizedUpdates: Partial<
    Omit<Product, 'id' | 'created_at' | 'updated_at'>
  > & { updated_at: string } = {
    ...updates,
    category: nextCategory,
    updated_at: new Date().toISOString(),
  };

  if (canUseRemoteWrites && supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from('products')
      .update(normalizedUpdates)
      .eq('id', id)
      .select()
      .single();

    if (!error) {
      return {
        ...data,
        category: normalizeCategory(data.category),
      };
    }

    console.error('Error updating product:', error.message);
  }

  const products = await readLocalProducts();
  const index = products.findIndex((item) => item.id === id);
  if (index < 0) return null;

  const current = products[index];
  const next: Product = {
    ...current,
    ...updates,
    price: updates.price !== undefined ? Number(updates.price) : current.price,
    category: nextCategory ?? current.category,
    updated_at: new Date().toISOString(),
  };

  products[index] = next;
  await writeLocalProducts(products);
  return next;
}

export async function deleteProduct(id: string): Promise<boolean> {
  requirePersistentWrites();

  if (canUseRemoteWrites && supabaseAdmin) {
    const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
    if (!error) return true;
    console.error('Error deleting product:', error.message);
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
    throw new Error('La subida de imagenes requiere Supabase configurado en el servidor.');
  }

  const { data, error } = await supabaseAdmin.storage.listBuckets();
  if (error) throw error;

  const bucketExists = data.some((bucket) => bucket.name === productImagesBucket);
  if (!bucketExists) {
    const { error: createError } = await supabaseAdmin.storage.createBucket(
      productImagesBucket,
      {
        public: true,
        fileSizeLimit: '5MB',
      }
    );
    if (createError && !/already exists/i.test(createError.message)) {
      throw createError;
    }
  }

  productImagesBucketReady = true;
}

function getFileExtension(fileName: string, mimeType: string) {
  const fileExtension = path.extname(fileName).toLowerCase();
  if (fileExtension) return fileExtension;
  if (mimeType === 'image/png') return '.png';
  if (mimeType === 'image/webp') return '.webp';
  if (mimeType === 'image/gif') return '.gif';
  return '.jpg';
}

export async function uploadProductImage(file: File) {
  requirePersistentWrites();

  if (!file.type.startsWith('image/')) {
    throw new Error('El archivo debe ser una imagen valida.');
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('La imagen no puede superar los 5 MB.');
  }

  await ensureProductImagesBucket();

  if (!supabaseAdmin) {
    throw new Error('La subida de imagenes no esta disponible.');
  }

  const extension = getFileExtension(file.name, file.type);
  const filePath = `products/${randomUUID()}${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabaseAdmin.storage
    .from(productImagesBucket)
    .upload(filePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (error) throw error;

  const { data } = supabaseAdmin.storage.from(productImagesBucket).getPublicUrl(filePath);
  return data.publicUrl;
}
