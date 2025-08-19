import { useEffect, useState } from "react";
import { useProductsStore } from "../../hooks/useProductsStore";
import type { Product } from "../../hooks/useProductsStore";
import Loader from "../Loader";
import Pagination from "../Pagination";
import ProductItem from "./components/ProductItem";

interface ProductListProps {
  products?: Product[];
  currentPage?: number;
  postsPerPage?: number;
  onTotalPostsChange?: (total: number) => void;
  onPageChange?: (page: number) => void;
  columns?: "3" | "4";
}

const ProductList = ({
  products,
  currentPage = 1,
  postsPerPage = 12,
  onTotalPostsChange,
  onPageChange,
  columns = "4",
}: ProductListProps) => {
  const {
    products: storeProducts,
    loading,
    error,
    fetchProducts,
  } = useProductsStore();
  const [internalPage, setInternalPage] = useState(currentPage);

  const allProducts = products ?? storeProducts;

  useEffect(() => {
    if (!products) {
      fetchProducts().then(() => {
        onTotalPostsChange?.(allProducts.length);
      });
    } else {
      onTotalPostsChange?.(allProducts.length);
    }
  }, [products, fetchProducts, allProducts, onTotalPostsChange]);

  useEffect(() => {
    setInternalPage(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setInternalPage(page);
    onPageChange?.(page);
  };

  if (loading) return <Loader />;
  if (error)
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;
  if (allProducts.length === 0) {
    return <p className="text-center text-gray-500">No products found.</p>;
  }

  const totalPages = Math.ceil(allProducts.length / postsPerPage);
  const startIndex = (internalPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const paginatedProducts = allProducts.slice(startIndex, endIndex);

  return (
    <div className="flex flex-col">
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
          columns === "4" ? "xl:grid-cols-4" : ""
        } gap-6`}
      >
        {paginatedProducts.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          totalPosts={allProducts.length}
          postsPerPage={postsPerPage}
          currentPage={internalPage}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default ProductList;
