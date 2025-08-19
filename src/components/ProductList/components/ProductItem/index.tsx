import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../../../../hooks/useCartStore";
import { useAuthStore } from "../../../../hooks/useAuthStore";
import toast from "react-hot-toast";
import Button from "../../../Button";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  photoUrl: string;
  category: string;
}

const ProductItem = ({ product }: { product: Product }) => {
  const navigate = useNavigate();
  const { user, loading } = useAuthStore();
  const { addItem, getCart } = useCartStore();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please sign in to add to cart");
      return;
    }

    try {
      setAdding(true);
      await addItem(
        {
          id: product.id,
          name: product.name,
          quantity: 1,
        },
        user.uid
      );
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

  const onAddToCartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    handleAddToCart();
  };

  return (
    <article
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {product.photoUrl && (
        <img
          src={product.photoUrl}
          alt={product.name}
          className="h-48 object-cover"
          loading="lazy"
        />
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-gray-900 font-semibold text-lg mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm flex-grow line-clamp-3">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col justify-center">
            {product.salePrice && product.salePrice < product.price ? (
              <>
                <span className="text-gray-500 line-through text-sm">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-red-600 font-semibold text-lg">
                  ${product.salePrice.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-[#333333] font-bold text-lg">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <Button
            onClick={onAddToCartClick}
            disabled={loading || adding}
            variant="warm"
            size="sm"
          >
            {adding ? "Adding..." : "Add to Cart"}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductItem;
