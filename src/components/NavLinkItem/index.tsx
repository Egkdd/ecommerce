import { NavLink } from "react-router-dom";

interface NavLinkItemProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function NavLinkItem({
  to,
  children,
  className = "",
  onClick,
}: NavLinkItemProps) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `text-gray-600 hover:text-[#8B5A2B] transition-colors font-junge text-base md:text-lg lg:text-xl ${
          isActive
            ? "underline underline-offset-4 decoration-[#8CA193] decoration-2"
            : ""
        } ${className}`
      }
    >
      {children}
    </NavLink>
  );
}
