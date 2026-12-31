import axios from "axios";
import type { ProductDto, ProductInput } from "../types/product";
import { data } from "react-router-dom";

const instance = axios.create({
  baseURL: "/api", // "http://localhost:8080",

  headers: { "Content-Type": "application/json" },
});

export const productApi = {
  getList: () => instance.get<ProductDto[]>("/product"), // "http://localhost:8080/api/product"

  insert: (data: ProductInput) => instance.post<string>("/product", data),
  getDetail: (num: number) => instance.get<ProductDto>(`/product/${num}`),
  update: (num: number, data: ProductInput) =>
    instance.put<string>(`/product/${num}`, data),
  delete: (num: number) => instance.delete<string>(`/product/${num}`),
};
