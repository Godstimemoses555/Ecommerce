import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useDommy } from "../../Store";

const Navbar = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navy=useNavigate()

  // ✅ Access Zustand store
  const { Cart } = useDommy();

  // ✅ Ensure Cart is an array to prevent reduce() error
  const cartItems = Array.isArray(Cart) ? Cart : [];

  // ✅ Safely calculate total items
  const totalItems = cartItems.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  // ✅ Update localStorage when Cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 left-0 z-90">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">MosTech</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-gray-600">Home</Link>
          <Link to="/Storepage" className="hover:text-gray-600">Store</Link>
          {/* <Link to="/Detail" className="hover:text-gray-600">Detail</Link> */}
          <Link to="/Cart" className="hover:text-gray-600">Cart</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4 relative">
          {/* Search Bar */}
          <div className="hidden md:flex items-center border rounded-full px-3 py-1">
            <input
              type="text"
              placeholder="Search..."
              className="outline-none text-sm"
            />
            <Search size={18} />
          </div>

          {/* Cart Icon */}
          <div className="relative">
            <button onClick={() => setCartOpen(!cartOpen)} className="relative">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Cart Dropdown */}
            {cartOpen && (
              <div className="absolute right-0 mt-3 w-52 bg-white shadow-lg rounded-lg p-4 animate-slide-down">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-gray-500">No items in cart</p>
                ) : (
                  <>
                    <p className="text-sm font-semibold">
                      Items in cart: {totalItems}
                    </p>
                    <Link
                      to="/Cart"
                      className="text-blue-600 underline block mt-2 text-sm"
                      onClick={() => setCartOpen(false)}
                    >
                      Go to Cart
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md p-4 
        space-y-3 animate-slide-down w-[400px] h-[300px] flex-col flex items-center justify-center">
          <Link className="text-[30px] font-bold" to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link className="text-[30px] font-bold" to="/Storepage" onClick={() => setMenuOpen(false)}>Shop</Link>
          {/* <Link to="/Detail" onClick={() => setMenuOpen(false)}>Details</Link> */}
          <Link className="text-[30px] font-bold" to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</Link>
          <Link className="text-[30px] font-bold" to="/Cart" onClick={() => setMenuOpen(false)}>Cart</Link>
          <button onClick={()=>navy("/")} className="w-[200px] h-[100px] bg-blue-600 text-white text-[20px]
           rounded-[5px] hover:bg-black transition duration-200">
            Back to Home
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
