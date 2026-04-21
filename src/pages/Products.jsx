import { Filters, PaginationContainer, ProductsContainer } from "../components";
import { customFetch } from "../utils";

const url = "/products";

// loader function to fetch data for this route
export const loader = async () => {
  const response = await customFetch(url);

  const products = response.data.data;
  const meta = response.data.meta;

  return { products, meta };
};

const Products = () => {
  return (
    <>
      {/* <Filters /> */}
      <ProductsContainer />
      <PaginationContainer />
    </>
  );
};

export default Products;
