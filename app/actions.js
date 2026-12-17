"use server";

import { revalidatePath } from "next/cache";

// Запрос проходит через rewrite /api/:path* в next.config.mjs.
const api = "http://127.0.0.1:3001/api";

async function request(path, method = "GET", body) {
  try {
    const response = await fetch(api + path, {
      method,
      cache: "no-store",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: JSON.stringify(body),
    });
    if (response.status === 204) return {};
    return await response.json();
  } catch {
    return { error: { message: "Нет связи с API. Проверьте сервер на порту 3000." } };
  }
}

export async function getCatalog(filters = {}) {
  const query = new URLSearchParams(filters);
  const [products, categories] = await Promise.all([
    request(`/products?${query}`),
    request("/categories"),
  ]);
  if (products.error) return products;
  if (categories.error) return categories;
  return { products, categories };
}

export async function saveProduct(id, product) {
  const result = id == null
    ? await request("/products", "POST", product)
    : await request(`/products/${Number(id)}`, "PATCH", product);
  if (!result.error) revalidatePath("/", "layout");
  return result;
}

export async function saveCategory(id, category) {
  const result = id == null
    ? await request("/categories", "POST", category)
    : await request(`/categories/${Number(id)}`, "PATCH", category);
  if (!result.error) revalidatePath("/", "layout");
  return result;
}

export async function deleteItem(resource, id) {
  if (resource !== "products" && resource !== "categories") {
    return { error: { message: "Неизвестный раздел" } };
  }
  const result = await request(`/${resource}/${Number(id)}`, "DELETE");
  if (!result.error) revalidatePath("/", "layout");
  return result;
}
