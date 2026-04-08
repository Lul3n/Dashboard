import api2 from ".";
import { AxiosError } from "axios";
import type { NewProductInput, Product } from "my-types";

// Define la forma de la respuesta del backend
interface ApiResponse<T> {
  payload: T;
}

export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const res = await api2.get<ApiResponse<Product[]>>("/products");
    console.log(res.data.payload)
    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;

    console.error("Error fetching products:", err.message);

    // Puedes lanzar el error para manejarlo en UI
    throw err;
  }
};

export const deleteProduct = async (id: number): Promise<void> => {
  try {
    await api2.delete(`/product/deleteproduct/${id}`);
  } catch (error) {
    const err = error as AxiosError;
    console.error("Error deleting product:", err.message);
    throw err;
  }
};

export const createProduct = async (data: NewProductInput): Promise<Product> => {
  try {
    const res = await api2.post<ApiResponse<Product>>("/product/createproduct", data);
    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;
    console.error("Error creaing product: ", err. message);
    throw err;
  }
};

export const updateProduct = async (id: number, data: NewProductInput): Promise<Product> => {
  try {
    const res = await api2.patch<ApiResponse<Product>>(`/product/updateproduct/${id}`, data);

    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;

    console.error("Error updating product:", err.message);

    throw err;
  }
};