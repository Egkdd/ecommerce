interface ButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "outline" | "warm";
  fullWidth?: boolean;
  loading?: boolean;
  className?: string;
}

const Button = ({
  onClick,
  children,
  disabled = false,
  type = "button",
  size = "md",
  variant = "primary",
  fullWidth = false,
  loading = false,
  className = "",
}: ButtonProps) => {
  const baseStyles =
    "rounded-md font-serif transition-colors duration-200 ease-in-out flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#629584]";

  const disabledStyles = "opacity-50 cursor-not-allowed";

  const sizeStyles =
    size === "sm"
      ? "px-3 py-1.5 text-sm"
      : size === "lg"
      ? "px-6 py-3 text-lg"
      : "px-5 py-2.5 text-base";

  const variantStyles =
    variant === "secondary"
      ? "bg-[#E2F1E7] text-[#387478] hover:bg-[#c9ddd3]"
      : variant === "outline"
      ? "border border-[#629584] text-[#629584] hover:bg-[#E2F1E7]"
      : variant === "warm"
      ? "border border-[#B0654D] bg-[#B0654D] text-[#F6F5F2] hover:bg-[#9a5743] hover:text-[#F6F5F2] active:bg-[#B0654D] active:text-[#F6F5F2] active:border-[#B0654D]"
      : "bg-[#629584] text-white hover:bg-[#4a766e]";

  const width = fullWidth ? "w-full" : "";

  const cursorStyles =
    disabled || loading ? "cursor-not-allowed" : "cursor-pointer";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${width} ${cursorStyles} ${
        disabled || loading ? disabledStyles : ""
      } ${className}`}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4 mr-2 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
