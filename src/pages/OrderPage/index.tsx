import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../hooks/useAuthStore";
import { useOrdersStore } from "../../hooks/useOrdersStore";
import toast from "react-hot-toast";
import Button from "../../components/Button";
import Loader from "../../components/Loader";
import Paragraph from "../../components/Paragraph";
import photo from "../../assets/images/emptyCart.png";

const OrderPage = () => {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuthStore();

  const {
    orders,
    loading: ordersLoading,
    error,
    fetchOrders,
  } = useOrdersStore();

  useEffect(() => {
    if (!user) {
      toast.error("Please sign in to view your orders");
      navigate("/");
      return;
    }
    fetchOrders(user.uid);
  }, [user, navigate, fetchOrders]);

  if (authLoading || ordersLoading) return <Loader />;
  if (error)
    return (
      <div className="text-red-600 text-center mt-10 font-semibold">
        Error: {error}
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 rounded-lg">
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <img
            src={photo}
            alt="No orders"
            className="w-64 h-64 object-contain"
          />
          <Paragraph>You have no orders. Start shopping now!</Paragraph>
        </div>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#F6F5F2] rounded-xl shadow-md overflow-hidden flex flex-col lg:flex-row lg:items-start gap-8 p-6"
            >
              <div className="flex-1 space-y-6">
                <div className="border-b pb-3">
                  <h3 className="text-xl font-semibold text-[#387478] break-all">
                    Order #{order.id}
                  </h3>
                  <Paragraph>
                    Placed on: {new Date(order.createdAt).toLocaleDateString()}
                  </Paragraph>
                  <Paragraph>
                    Status: <span className="capitalize">{order.status}</span>
                  </Paragraph>
                </div>

                {order.items.map((item) => {
                  const formattedPrice = item.price.toFixed(2);
                  const formattedSubtotal = item.subtotal.toFixed(2);

                  return (
                    <div
                      key={item.productId}
                      className="flex flex-col sm:flex-row items-center border border-gray-200 rounded-lg p-4 gap-4"
                    >
                      <img
                        src={item.photoUrl}
                        alt={item.name}
                        className="w-full sm:w-32 h-32 object-cover rounded-md"
                      />
                      <div className="flex-1 w-full">
                        <h4 className="text-lg font-semibold text-[#387478]">
                          {item.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-700 text-sm font-medium mt-2">
                          <Paragraph>
                            Price:{" "}
                            <span className="text-[#629584]">
                              ${formattedPrice}
                            </span>
                          </Paragraph>
                          <Paragraph>Quantity: {item.quantity}</Paragraph>
                          <Paragraph>
                            Subtotal:{" "}
                            <span className="text-[#387478] font-semibold">
                              ${formattedSubtotal}
                            </span>
                          </Paragraph>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:w-80 w-full flex-shrink-0 p-6 bg-[#F6F5F2] rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-5 text-[#243642]">
                  Total:{" "}
                  <span className="text-[#629584]">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                </h3>
                <Button
                  onClick={() => navigate("/catalog")}
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  Back to Catalog
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
