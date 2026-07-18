import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

const Product = () => {
  const { productId } = useParams();
  console.log(productId);

  const fetchProduct = async () => {
    const res = await fetch(`https://dummyjson.com/products/${productId}`);
    const data = await res.json();
    return data;
  };
  const {
    isLoading,
    error,
    data: product,
  } = useQuery({ queryKey: ["product", productId], queryFn: fetchProduct });

  if (error) {
    return (
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        Error : {error.message}
      </h2>
    );
  }

  if (isLoading) {
    return (
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        Loading...
      </h2>
    );
  }

  return <div>Product : {product.title}</div>;
};

export default Product;
