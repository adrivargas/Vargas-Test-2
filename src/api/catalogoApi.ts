import type { PicsumItem } from "../types/catalogo";
import { http } from "./http";

export async function getCatalog(params: { page: number; limit: number }) {
  const { page, limit } = params;

  const res = await http.get<PicsumItem[]>("https://picsum.photos/v2/list?page=1&limit=12", {
    params: { page, limit },
  });

  return res.data;
}
