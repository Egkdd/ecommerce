import { useCartStore } from "../../hooks/useCartStore";
import { useNavigate } from "react-router-dom";

export default function CartIndicator() {
  const itemsCount: number = useCartStore((state) => state.totalQuantity);
  const navigate = useNavigate();

  return (
    <div
      className="relative cursor-pointer"
      onClick={() => navigate("/cart")}
      role="button"
      aria-label="Cart"
    >
      <svg
        className="w-6 h-6 text-[#4A4A4A] hover:text-[#8B5A2B] transition-colors"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 7V4a2 2 0 012-2h2a2 2 0 012 2v3m-4 0h4m-6 0v10a2 2 0 002 2h4a2 2 0 002-2V7h-6m-2 10H7a2 2 0 01-2-2V7h5"
        />
      </svg>
      {itemsCount > 0 && (
        <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-[#4A4A4A] hover:bg-[#8B5A2B] rounded-full transition-colors">
          {itemsCount}
        </span>
      )}
    </div>
  );
}
