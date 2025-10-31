import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

export function getProducts() {
  try {
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading products:', error);
    return [];
  }
}

export function getProductBySlug(slug) {
  const products = getProducts();
  return products.find(p => p.slug === slug);
}

export function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id === id);
}

export function addProduct(product) {
  const products = getProducts();
  const newProduct = {
    ...product,
    id: Date.now().toString(),
    lastUpdated: new Date().toISOString(),
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

export function updateProduct(id, updates) {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) return null;
  
  products[index] = {
    ...products[index],
    ...updates,
    lastUpdated: new Date().toISOString(),
  };
  
  saveProducts(products);
  return products[index];
}

function saveProducts(products) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2));
  } catch (error) {
    console.error('Error saving products:', error);
    throw error;
  }
}

export function getInventoryStats() {
  const products = getProducts();
  return {
    totalProducts: products.length,
    lowStock: products.filter(p => p.inventory < 10).length,
    outOfStock: products.filter(p => p.inventory === 0).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.inventory), 0),
    categories: [...new Set(products.map(p => p.category))],
  };
}