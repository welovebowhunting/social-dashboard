import { mockBrands, mockManagers } from "../mock-data";
import type { Brand, Manager } from "../types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export async function getBrands(): Promise<Brand[]> {
  if (USE_MOCK) return mockBrands;
  return mockBrands;
}

export async function getManagers(): Promise<Manager[]> {
  if (USE_MOCK) return mockManagers;
  return mockManagers;
}
