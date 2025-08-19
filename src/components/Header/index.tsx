import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../../hooks/useCartStore";
import { useAuthStore } from "../../hooks/useAuthStore";
import { toast } from "react-hot-toast";
import AuthForm from "../AuthForm";
import Button from "../Button";
import CartIndicator from "../CartIndicator";

import NavLinkItem from "../NavLinkItem";

import logo from "../../assets/images/logo.svg";

type UserMenuProps = {
  onOrders: () => void;
  onLogout: () => void;
  isMobile?: boolean;
};

function UserMenu({ onOrders, onLogout, isMobile = false }: UserMenuProps) {
  const buttonClass = isMobile ? "" : "rounded-lg px-4 py-2 text-sm";
  return (
    <div
      className={`flex flex-col ${isMobile ? "space-y-2" : "space-y-1 p-1"}`}
    >
      <Button
        onClick={onOrders}
        variant={isMobile ? "outline" : "primary"}
        fullWidth={isMobile}
        className={buttonClass}
      >
        My Orders
      </Button>
      <Button
        onClick={onLogout}
        variant="primary"
        fullWidth={isMobile}
        className={buttonClass}
      >
        Sign Out
      </Button>
    </div>
  );
}

export default function Header() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const getCart = useCartStore((state) => state.getCart);
  const setCart = useCartStore((state) => state.setCart);
  const items = useCartStore((state) => state.items);

  useEffect(() => {
    if (user) {
      getCart(user.uid);
    } else if (items.length > 0) {
      setCart([]);
    }
  }, [user, getCart, setCart, items]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      setCart([]);
      setIsUserMenuOpen(false);
      setIsMobileMenuOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to sign out. Please try again.");
    }
  };

  const navLinks = (
    <>
      <NavLinkItem to="/catalog" onClick={() => setIsMobileMenuOpen(false)}>
        Catalog
      </NavLinkItem>
      <NavLinkItem to="/about" onClick={() => setIsMobileMenuOpen(false)}>
        About
      </NavLinkItem>
      <NavLinkItem to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
        Contact
      </NavLinkItem>
    </>
  );

  return (
    <>
      <header className="bg-[#F6F5F2] shadow-sm fixed top-0 left-0 right-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center text-xl font-lora text-[#4A4A4A]"
            >
              <img
                src={logo}
                alt="logo"
                className="max-h-10 h-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/fallback-logo.png";
                }}
              />
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              {navLinks}
              <CartIndicator />
              <div className="relative" ref={menuRef}>
                {user ? (
                  <>
                    <img
                      src={user.photoURL || "/default-avatar.png"}
                      alt="avatar"
                      className="w-9 h-9 rounded-full cursor-pointer border-2 border-[#4A4A4A]"
                      onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    />
                    {isUserMenuOpen && (
                      <div className="absolute right-0 top-full mt-1 bg-[#F6F5F2] text-[#243642] rounded shadow-lg ring-1 ring-[#D3D3D3] ring-opacity-5 z-50 whitespace-nowrap">
                        <UserMenu
                          onOrders={() => {
                            navigate("/orders");
                            setIsUserMenuOpen(false);
                          }}
                          onLogout={handleLogout}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex space-x-2 ml-4">
                    <Button
                      onClick={() => {
                        setAuthMode("signin");
                        setAuthOpen(true);
                      }}
                      variant="outline"
                    >
                      Sign In
                    </Button>
                    <Button
                      onClick={() => {
                        setAuthMode("signup");
                        setAuthOpen(true);
                      }}
                      variant="primary"
                    >
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>
            </nav>

            <div className="md:hidden flex items-center space-x-4">
              <CartIndicator />
              {user && (
                <img
                  src={user.photoURL || "/default-avatar.png"}
                  alt="avatar"
                  className="w-9 h-9 rounded-full border-2 border-[#4A4A4A] cursor-pointer"
                  onClick={() => setIsUserMenuOpen((prev) => !prev)}
                />
              )}
              <button
                className="p-2 rounded-md focus:outline-none"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              >
                <svg
                  className="w-6 h-6 text-[#4A4A4A]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-2 flex flex-col space-y-4 pb-2">
              {navLinks}
              {user ? (
                <UserMenu
                  isMobile
                  onOrders={() => {
                    navigate("/orders");
                    setIsMobileMenuOpen(false);
                  }}
                  onLogout={handleLogout}
                />
              ) : (
                <div className="flex flex-col space-y-2">
                  <Button
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    variant="outline"
                    fullWidth
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    variant="primary"
                    fullWidth
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {authOpen && (
          <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-40">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg relative">
              <AuthForm mode={authMode} onClose={() => setAuthOpen(false)} />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
