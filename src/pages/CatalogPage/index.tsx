import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProductsStore } from "../../hooks/useProductsStore";
import { categories } from "../../assets/constants/categories";
import { sortOptions } from "../../assets/constants/sortOptions";
import type { Product } from "../../hooks/useProductsStore";
import Button from "../../components/Button";
import Filters from "../../components/Filters";
import Loader from "../../components/Loader";
import noProducts from "../../assets/images/noProducts.png";
import ProductList from "../../components/ProductList";
import Sorting from "../../components/Sorting";

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, error, fetchProducts } = useProductsStore();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | "">("");
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({
    min: 0,
    max: 10000,
  });
  const [showOnSale, setShowOnSale] = useState<boolean | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 12;
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isSortingOpen, setIsSortingOpen] = useState(false);
  const [currentSortValue, setCurrentSortValue] = useState("");

  useEffect(() => {
    const categoryParam = searchParams.get("category")?.toLowerCase();
    if (categoryParam) {
      const formattedCategory =
        categories.find((cat) => cat.toLowerCase() === categoryParam) || "";
      setSelectedCategory(formattedCategory);
    }
  }, [searchParams]);

  const resetFilters = () => {
    setSelectedCategory("");
    setPriceRange({ min: 0, max: 10000 });
    setShowOnSale(null);
    setCurrentPage(1);
    setSearchParams({});
  };

  const resetSorting = () => {
    setCurrentSortValue("");
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    filtered = filtered.filter((p) => {
      const priceToCheck = p.salePrice ?? p.price;
      return priceToCheck >= priceRange.min && priceToCheck <= priceRange.max;
    });

    if (showOnSale !== null) {
      filtered = filtered.filter((p) =>
        showOnSale
          ? typeof p.salePrice === "number" && p.salePrice < p.price
          : !p.salePrice || p.salePrice >= p.price
      );
    }

    if (currentSortValue) {
      filtered = [...filtered].sort((a, b) => {
        switch (currentSortValue) {
          case "price-asc":
            return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
          case "price-desc":
            return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
          case "name-asc":
            return a.name.localeCompare(b.name);
          case "name-desc":
            return b.name.localeCompare(a.name);
          default:
            return 0;
        }
      });
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [selectedCategory, priceRange, showOnSale, products, currentSortValue]);

  useEffect(() => {
    if (isFiltersOpen || isSortingOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isFiltersOpen, isSortingOpen]);

  if (loading) return <Loader />;
  if (error)
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;

  return (
    <div className="p-4 sm:p-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:gap-6 min-h-[calc(100vh-4rem)]">
        <aside className="hidden md:block md:w-60 md:sticky md:top-16 md:self-start">
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(value) => {
              setSelectedCategory(value);
              setSearchParams(value ? { category: value.toLowerCase() } : {});
            }}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            showOnSale={showOnSale}
            onShowOnSaleChange={setShowOnSale}
            onResetFilters={resetFilters}
          />
          <div className="mt-6">
            <Sorting
              options={sortOptions}
              selectedValue={currentSortValue}
              onChange={setCurrentSortValue}
              onResetSorting={resetSorting}
            />
          </div>
        </aside>

        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex gap-4 mb-6 md:hidden justify-center">
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsSortingOpen(true)}
            >
              Sort
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsFiltersOpen(true)}
            >
              Filters
            </Button>
          </div>

          {isSortingOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-[#F6F5F2] p-6 rounded-lg w-80 max-w-full relative shadow-lg">
                <button
                  className="absolute top-2 right-2 text-black text-3xl font-bold hover:text-gray-700"
                  onClick={() => setIsSortingOpen(false)}
                  aria-label="Close"
                >
                  ×
                </button>

                <Sorting
                  options={sortOptions}
                  selectedValue={currentSortValue}
                  onChange={setCurrentSortValue}
                  onResetSorting={() => {
                    resetSorting();
                    setIsSortingOpen(false);
                  }}
                />
              </div>
            </div>
          )}

          {isFiltersOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-[#F6F5F2] p-6 rounded-lg w-80 max-w-full relative shadow-lg">
                <button
                  className="absolute top-2 right-2 text-black text-3xl font-bold hover:text-gray-700"
                  onClick={() => setIsFiltersOpen(false)}
                  aria-label="Close"
                >
                  ×
                </button>

                <Filters
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={(value) => setSelectedCategory(value)}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  showOnSale={showOnSale}
                  onShowOnSaleChange={setShowOnSale}
                  onResetFilters={() => {
                    resetFilters();
                    setIsFiltersOpen(false);
                  }}
                />
              </div>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="text-center">
              <img
                src={noProducts}
                alt="No products"
                className="w-full max-w-sm mx-auto"
              />
              <p className="text-gray-500 text-base sm:text-lg mt-4">
                No products found.
              </p>
            </div>
          ) : (
            <ProductList
              products={filteredProducts}
              currentPage={currentPage}
              postsPerPage={postsPerPage}
              columns="3"
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;
