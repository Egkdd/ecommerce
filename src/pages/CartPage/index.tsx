import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../../hooks/useCartStore";
import { useOrdersStore } from "../../hooks/useOrdersStore";
import { useAuthStore } from "../../hooks/useAuthStore";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import emptyCart from "../../assets/images/emptyCart.png";
import Loader from "../../components/Loader";
import Paragraph from "../../components/Paragraph";

const CartPage = () => {
  const { user } = useAuthStore();
  const {
    items: cartItems,
    getCart,
    updateItemQuantity,
    removeItem,
    clearCart,
  } = useCartStore();
  const { createOrder } = useOrdersStore();

  const [loading, setLoading] = useState(false);
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);
  const [creatingOrder, setCreatingOrder] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      toast.error("Please sign in to view your cart");
      navigate("/");
      return;
    }

    const fetchCartItems = async () => {
      setLoading(true);
      try {
        await getCart(user.uid);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCartItems();
  }, [user, navigate, getCart]);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (!user || newQuantity < 1) return;
    setUpdatingItemId(itemId);
    try {
      await updateItemQuantity(user.uid, itemId, newQuantity);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update quantity"
      );
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    if (!user) return;
    setUpdatingItemId(itemId);
    try {
      await removeItem(user.uid, itemId);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove item");
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleClearCart = async () => {
    if (!user) return;
    try {
      await clearCart(user.uid);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to clear cart");
    }
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = item.product?.salePrice ?? item.product?.price ?? 0;
    return sum + price * item.quantity;
  }, 0);

  const handleProceedToCheckout = async () => {
    if (!user) {
      toast.error("Please sign in to place an order");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setCreatingOrder(true);

    const orderItems = cartItems.map((item) => {
      const price = item.product?.salePrice ?? item.product?.price ?? 0;
      return {
        productId: item.product?.id ?? item.id,
        name: item.product?.name ?? item.name ?? "",
        quantity: item.quantity,
        price,
        subtotal: price * item.quantity,
        photoUrl: item.product?.photoUrl ?? "",
      };
    });

    try {
      const orderId = await createOrder(user.uid, orderItems, totalPrice);
      if (orderId) {
        await clearCart(user.uid);
        navigate(`/order-confirmation`);
      } else {
        throw new Error("Failed to create order");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create order"
      );
    } finally {
      setCreatingOrder(false);
    }
  };

  if (!user || loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-6 py-7 rounded-lg">
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <img
            src={emptyCart}
            alt="Empty cart"
            className="w-90 h-90 object-contain"
          />
          <Paragraph>Your cart is empty. Start adding some products!</Paragraph>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-start gap-8">
          <div className="flex-1 space-y-6">
            {cartItems.map((item) => {
              const price = item.product?.salePrice ?? item.product?.price ?? 0;
              const formattedPrice = price.toFixed(2);
              const originalPrice = item.product?.price.toFixed(2) ?? "0.00";

              return (
                <div
                  key={item.id}
                  className="relative flex flex-col md:flex-row items-center border border-gray-300 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <Button
                    onClick={() => handleRemoveItem(item.id)}
                    disabled={updatingItemId === item.id}
                    className="absolute top-2 right-2 w-8 h-9 flex items-center justify-center rounded transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Remove item"
                    variant="warm"
                    type="button"
                  >
                    ×
                  </Button>

                  <img
                    src={item.product?.photoUrl ?? ""}
                    alt={item.product?.name ?? item.name ?? ""}
                    className="w-full md:w-40 h-40 object-cover rounded-md mb-4 md:mb-0 md:mr-6"
                  />
                  <div className="flex-1 w-full">
                    <h3 className="text-2xl font-semibold text-[#387478] mb-1">
                      {item.product?.name ?? item.name ?? ""}
                    </h3>
                    <Paragraph>{item.product?.description ?? ""}</Paragraph>

                    <div className="flex flex-wrap items-center gap-6 text-gray-700 text-sm font-medium mt-2">
                      <Paragraph>
                        Price:{" "}
                        {item.product?.salePrice ? (
                          <>
                            <span className="text-gray-400 line-through">
                              ${originalPrice}
                            </span>{" "}
                            <span className="text-[#629584] font-semibold">
                              ${formattedPrice}
                            </span>
                          </>
                        ) : (
                          <span className="text-[#629584]">
                            ${formattedPrice}
                          </span>
                        )}
                      </Paragraph>

                      <div className="flex items-center gap-2">
                        <Paragraph>Quantity:</Paragraph>
                        <Button
                          variant="primary"
                          className="w-7 h-9 p-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          disabled={
                            updatingItemId === item.id || item.quantity === 1
                          }
                        >
                          −
                        </Button>
                        <span className="min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="primary"
                          className="w-7 h-9 p-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          disabled={updatingItemId === item.id}
                        >
                          +
                        </Button>
                      </div>

                      <Paragraph>
                        Subtotal:{" "}
                        <span className="text-[#387478] font-semibold">
                          ${(price * item.quantity).toFixed(2)}
                        </span>
                      </Paragraph>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:w-80 flex-shrink-0 p-6 bg-[#F6F5F2] rounded-xl shadow-lg sticky top-20">
            <h3 className="text-3xl font-bold mb-5 text-[#243642]">
              Total:{" "}
              <span className="text-[#629584]">${totalPrice.toFixed(2)}</span>
            </h3>

            <div className="flex flex-col gap-4">
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                className="w-auto"
              >
                Back to Products
              </Button>
              <Button
                onClick={handleProceedToCheckout}
                className="w-auto"
                disabled={creatingOrder}
              >
                {creatingOrder ? "Processing..." : "Proceed to Checkout"}
              </Button>
              <Button
                onClick={handleClearCart}
                variant="warm"
                className="w-auto"
              >
                Clear Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
