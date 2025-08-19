import { useEffect, useState } from "react";
import { useProductsStore } from "../../hooks/useProductsStore";
import { categories } from "../../assets/constants/categories";
import { categoryImages } from "../../assets/constants/categoryImages";
import CategoryTile from "../../components/CategoryTile";
import homePhoto from "../../assets/images/homePhoto.jpg";
import Loader from "../../components/Loader";
import ProductList from "../../components/ProductList";
import Slider from "../../components/Slider";
import TextImageBlock from "../../components/TextImageBlock";

const HomePage = () => {
  const { products, loading, error, fetchProducts } = useProductsStore();
  const [promotionalProducts, setPromotionalProducts] = useState<
    typeof products
  >([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const filtered = products.filter(
      (product) =>
        product.salePrice !== undefined &&
        product.salePrice !== null &&
        product.salePrice < product.price
    );
    setPromotionalProducts(filtered);
  }, [products]);

  if (loading) return <Loader />;
  if (error)
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <Slider />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {categories.map((category) => (
          <CategoryTile
            key={category}
            category={category}
            bgImage={categoryImages[category]}
          />
        ))}
      </div>

      <TextImageBlock
        title="Vohnyk"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
        imageSrc={homePhoto}
        bgColor="#8CA193"
        reverse
      />

      <h2 className="text-3xl sm:text-4xl md:text-5xl text-center font-semibold mb-4 mt-8 sm:mt-12">
        Promotional Products
      </h2>

      <ProductList
        products={promotionalProducts}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        columns="4"
      />
    </div>
  );
};

export default HomePage;
