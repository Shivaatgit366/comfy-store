import { useLoaderData } from "react-router-dom";
import { customFetch } from "../utils";
import { Hero, FeaturedProducts } from "../components";

const url = "/products?featured=true";

// Loader function to fetch the data for the landing page
export const loader = async () => {
  const response = await customFetch(url);
  const products = response.data.data;
  return { products };
};

// Landing component that uses the loader data
const Landing = () => {
  const { products } = useLoaderData(); // Get the products from the loader data

  return (
    <>
      <Hero products={products} />
      <FeaturedProducts />
    </>
  );
};

export default Landing;
