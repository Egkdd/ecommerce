import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCartStore } from "../../hooks/useCartStore";
import { useProductsStore } from "../../hooks/useProductsStore";
import { useAuthStore } from "../../hooks/useAuthStore";
import type { Product } from "../../hooks/useProductsStore";
import { toast } from "react-hot-toast";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import Paragraph from "../../components/Paragraph";

const ProductPage = () => {
  const { productId } = useParams<{ productId?: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const user = useAuthStore((state) => state.user);

  const addItem = useCartStore((state) => state.addItem);
  const getCart = useCartStore((state) => state.getCart);
  const fetchProductById = useProductsStore((state) => state.fetchProductById);
  const productError = useProductsStore((state) => state.error);

  useEffect(() => {
    if (!productId) {
      toast.error("Invalid product ID");
      navigate("/");
      return;
    }

    const id = productId;

    const fetchProduct = async () => {
      setLoading(true);
      const fetchedProduct = await fetchProductById(id);
      setLoading(false);
      if (fetchedProduct) {
        setProduct(fetchedProduct);
      } else {
        toast.error(productError || "Product not found");
        navigate("/");
      }
    };

    fetchProduct();
  }, [productId, navigate, fetchProductById, productError]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please sign in to add to cart");
      return;
    }
    if (!product) return;

    try {
      setAdding(true);
      await addItem({ id: product.id, name: product.name, quantity }, user.uid);
      await getCart(user.uid);
    } catch (error) {
      toast.error(
        `Failed to add to cart: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <Loader />;
  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-5">
      <Button
        onClick={() => navigate(-1)}
        variant="primary"
        size="md"
        className="mb-4"
      >
        &larr; Back
      </Button>

      <div className="flex flex-col md:flex-row gap-6 mt-10">
        <img
          src={product.photoUrl}
          alt={product.name}
          className="w-full md:w-1/2 h-auto object-cover rounded"
          loading="lazy"
        />
        <div className="flex flex-col flex-grow">
          <h1 className="text-3xl font-semibold mb-4">{product.name}</h1>
          <Paragraph>{product.description}</Paragraph>

          <div className="mt-2 mb-6">
            {product.salePrice && product.salePrice < product.price ? (
              <div className="flex items-baseline space-x-3">
                <span className="line-through text-gray-500 text-xl">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-red-600 font-bold text-2xl">
                  ${product.salePrice.toFixed(2)}
                </span>
              </div>
            ) : (
              <span className="text-gray-900 font-bold text-2xl">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <Button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-1 rounded"
              variant="outline"
              size="sm"
            >
              -
            </Button>
            <span className="text-lg font-semibold">{quantity}</span>
            <Button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-3 py-1 rounded"
              variant="primary"
              size="sm"
            >
              +
            </Button>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={adding}
            variant="primary"
            size="md"
          >
            {adding ? "Adding..." : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
