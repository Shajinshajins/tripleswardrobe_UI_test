export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'jewelry' | 'clothing';
  subCategory: string;
  sizes?: string[];
  stock: number;
}

export interface CartItem {
  product: Product;
  size?: string;
  qty: number;
}

export const WHATSAPP_NUMBER = '919876543210';

const isJewelry = (value: string): value is Product['category'] =>
  value.trim().toLowerCase() === 'jewelry';

const normalizeCategory = (value: string): Product['category'] =>
  isJewelry(value) ? 'jewelry' : 'clothing';

const toNumber = (value: string): number => {
  const digits = value.replace(/[^0-9.]/g, '');
  return Number(digits) || 0;
};

const rowToProduct = (row: Record<string, string>): Product | null => {
  const id = (row.id ?? '').trim();
  const name = (row.name ?? '').trim();
  const image = (row.image ?? '').trim();
  const price = toNumber(row.price ?? '');
  if (!id || !name || !image || !price) return null;

  const sizesRaw = (row.sizes ?? '').trim();
  const stock = toNumber(row.stock ?? '1');

  return {
    id,
    name,
    description: (row.description ?? '').trim(),
    price,
    originalPrice: row.originalprice ? toNumber(row.originalprice) : undefined,
    image,
    category: normalizeCategory(row.category ?? ''),
    subCategory: (row.subcategory ?? 'General').trim(),
    sizes: sizesRaw
      ? sizesRaw.split(/[|,]/).map((s) => s.trim()).filter(Boolean)
      : undefined,
    stock: stock > 0 ? stock : 0,
  };
};

const fallback: Product[] = [
  {
    id: 'JW-001',
    name: 'Aurelia Gold Pendant Necklace',
    description: 'A delicate gold-toned chain carrying an ornate pendant, finished by hand for a soft vintage shine.',
    price: 1850,
    originalPrice: 2200,
    image: 'https://images.pexels.com/photos/19869445/pexels-photo-19869445.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'jewelry',
    subCategory: 'Necklaces',
    stock: 5,
  },
  {
    id: 'JW-002',
    name: 'Noir Square Pendant Chain',
    description: 'A modern gold chain with a striking black square pendant — minimal, bold, and made to layer.',
    price: 1250,
    image: 'https://images.pexels.com/photos/33452872/pexels-photo-33452872.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'jewelry',
    subCategory: 'Chains',
    stock: 8,
  },
  {
    id: 'JW-003',
    name: 'Heritage Temple Necklace',
    description: 'Traditional temple-style gold necklace displayed on a sculpted stand, echoing classic South Indian craft.',
    price: 4200,
    originalPrice: 4800,
    image: 'https://images.pexels.com/photos/29013500/pexels-photo-29013500.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'jewelry',
    subCategory: 'Necklaces',
    stock: 3,
  },
  {
    id: 'JW-004',
    name: 'Petal Bead Gold Chain',
    description: 'Featherlight gold chain strung with tiny beads — an everyday piece that sits close to the skin.',
    price: 990,
    image: 'https://images.pexels.com/photos/32874210/pexels-photo-32874210.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'jewelry',
    subCategory: 'Chains',
    stock: 12,
  },
  {
    id: 'CL-001',
    name: 'Vermilion Silk Saree',
    description: 'A vibrant red saree woven through with traditional motifs — made for weddings and festive evenings.',
    price: 3600,
    image: 'https://images.pexels.com/photos/14928074/pexels-photo-14928074.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'clothing',
    subCategory: 'Sarees',
    sizes: ['Free Size'],
    stock: 6,
  },
  {
    id: 'CL-002',
    name: 'Garden Festive Saree Set',
    description: 'Soft draped sarees in festive tones with graceful fall — a favourite for family functions.',
    price: 2950,
    originalPrice: 3400,
    image: 'https://images.pexels.com/photos/7920055/pexels-photo-7920055.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'clothing',
    subCategory: 'Sarees',
    sizes: ['Free Size'],
    stock: 4,
  },
  {
    id: 'CL-003',
    name: 'Ivory Meadow Couple Set',
    description: 'Coordinated traditional wear in light earthy tones, photographed in a summer meadow.',
    price: 5100,
    image: 'https://images.pexels.com/photos/36747092/pexels-photo-36747092.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'clothing',
    subCategory: 'Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 5,
  },
  {
    id: 'CL-004',
    name: 'Garland Bloom Festive Drape',
    description: 'A richly hued festive drape styled with fresh floral garlands — bold, celebratory, one of a kind.',
    price: 4450,
    image: 'https://images.pexels.com/photos/38969253/pexels-photo-38969253.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
    category: 'clothing',
    subCategory: 'Sarees',
    sizes: ['Free Size'],
    stock: 2,
  },
];

const csvCell = (value: string): string => {
  if (value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/""/g, '"');
  }
  return value;
};

const parseCsvLine = (line: string): string[] => {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells.map(csvCell);
};

const CSV_URL_STORAGE_KEY = 'tswb_sheet_url';

export const getSavedSheetUrl = (): string =>
  localStorage.getItem(CSV_URL_STORAGE_KEY) ?? '';

export const saveSheetUrl = (url: string): void => {
  localStorage.setItem(CSV_URL_STORAGE_KEY, url.trim());
};

const toCsvUrl = (url: string): string => {
  const trimmed = url.trim();
  if (/\/export\?format=csv/.test(trimmed)) return trimmed;
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match) return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv`;
  return trimmed;
};

const parseCsv = (text: string): Product[] => {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]).map((h) =>
    h.trim().toLowerCase().replace(/\s+/g, '')
  );
  const products: Product[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i]);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = cells[idx] ?? '';
    });
    const product = rowToProduct(row);
    if (product) products.push(product);
  }
  return products;
};

export const loadProducts = async (): Promise<{ products: Product[]; source: 'sheet' | 'local' }> => {
  const sheetUrl = getSavedSheetUrl();
  if (sheetUrl) {
    try {
      const res = await fetch(toCsvUrl(sheetUrl));
      if (res.ok) {
        const text = await res.text();
        if (text.trim().startsWith('<')) throw new Error('Sheet not published');
        const products = parseCsv(text);
        if (products.length > 0) {
          return { products, source: 'sheet' };
        }
        throw new Error('Sheet returned no valid products');
      }
      throw new Error(`Sheet fetch failed (${res.status})`);
    } catch {
      return { products: fallback, source: 'local' };
    }
  }
  return { products: fallback, source: 'local' };
};

export const SAMPLE_SHEET_HEADERS = 'id,name,description,price,originalprice,image,category,subcategory,sizes,stock';

export const buildSampleCsv = (): string =>
  [
    SAMPLE_SHEET_HEADERS,
    ...fallback.map(
      (p) =>
        [
          p.id,
          `"${p.name}"`,
          `"${p.description}"`,
          p.price,
          p.originalPrice ?? '',
          p.image,
          p.category,
          p.subCategory,
          p.sizes ? p.sizes.join('|') : '',
          p.stock,
        ].join(',')
    ),
  ].join('\n');

export { fallback as FALLBACK_PRODUCTS };
