import httpClient from "./httpClient";
import { API } from "../config/api";

const toOption = (item) => {
  if (typeof item === "string") return { value: item, label: item };
  const label = item.name ?? item.label ?? item.value ?? "";
  return {
    value: String(item.slug ?? item.value ?? item.code ?? label),
    label,
    count: item.count ?? item.productCount,
    hex: item.hex ?? item.hexCode,
  };
};
const toList = (value) => (Array.isArray(value) ? value.map(toOption) : []);

// GET /products/filter-options, same audience/petType/twinFor as the product list
export async function fetchFilterOptions({ audience, twinFor, petType } = {}) {
  const params = {};
  if (audience && audience !== "all") params.audience = audience;
  if (twinFor && twinFor !== "all") params.twinFor = twinFor;
  if (petType && petType !== "all") params.petType = petType;

  const { data = {} } = await httpClient.get(API.products.filters, { params });
  return {
    categories: toList(data.categories),
    brands: toList(data.brands),
    sizes: toList(data.sizes),
    colours: toList(data.colours ?? data.colors),
    price: {
      min: Number(data.priceRange?.min ?? data.minPrice ?? 0),
      max: Number(data.priceRange?.max ?? data.maxPrice ?? 0),
    },
  };
}
