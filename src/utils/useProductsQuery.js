import { useQuery } from "@tanstack/react-query";
import { supabase } from "./supabaseClient";

// 🔹 1. Fetch all products
const fetchProducts = async () => {
  const { data, error } = await supabase.from("variations").select(`
      id,
      title,
      description,
    `);

  if (error) throw new Error(error.message);
  return data;
};

export const useProductsQuery = () => {
  return useQuery({
    queryKey: ["variations"],
    queryFn: fetchProducts,
  });
};

// 🔹 2. Fetch single product by ID
const fetchSingleProduct = async (id) => {
  const { data, error } = await supabase
    .from("variations")
    .select(
      `
      id,
      title,
      description,
    `,
    )
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
};

export const useSingleProductQuery = (id) => {
  return useQuery({
    queryKey: ["variation", id],
    queryFn: () => fetchSingleProduct(id),
    enabled: !!id, // prevents query from running if id is undefined
  });
};
