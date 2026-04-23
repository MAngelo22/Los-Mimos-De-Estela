export interface ProductInput {
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

function readText(value: unknown) {
  return String(value ?? '').trim();
}

function isValidImageUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateProductInput(body: unknown) {
  const source = typeof body === 'object' && body !== null ? body : {};
  const record = source as Record<string, unknown>;

  const title = readText(record.title);
  const description = readText(record.description);
  const image = readText(record.image);
  const category = readText(record.category);
  const price = Number(record.price);

  if (!title || !description || !image || !category) {
    return {
      error: 'Titulo, descripcion, imagen y grupo son obligatorios.',
    };
  }

  if (!Number.isFinite(price) || price < 0) {
    return { error: 'El precio debe ser un numero valido mayor o igual que 0.' };
  }

  if (!isValidImageUrl(image)) {
    return { error: 'La imagen debe ser una URL publica valida.' };
  }

  return {
    data: {
      title,
      description,
      image,
      category,
      price: Number(price.toFixed(2)),
    } satisfies ProductInput,
  };
}
