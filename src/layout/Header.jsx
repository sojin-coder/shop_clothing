import React, { useState } from "react";
import { Search, ShoppingCart, ChevronDown, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-[#1e1e1e] text-white p-4 sticky top-0 z-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Left Menu */}
          <ul className="flex items-center gap-6 text-sm">

            <Link to="/" className="hover:text-red-500">
              Home
            </Link>

            {/* Product Dropdown */}
            <li className="relative">

              <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 cursor-pointer hover:text-red-500"
              >
                Product <ChevronDown size={16} />
              </div>

              {open && (
                <div className="absolute top-full left-0 mt-2 bg-white text-black rounded-md shadow-lg w-40 z-20">

                  <ul className="py-2">

                    <Link to="/category/man" onClick={() => setOpen(false)}>
                      <li className="px-4 py-2 hover:bg-red-500 hover:text-white cursor-pointer">
                        Men
                      </li>
                    </Link>

                    <Link to="/category/woman" onClick={() => setOpen(false)}>
                      <li className="px-4 py-2 hover:bg-red-500 hover:text-white cursor-pointer">
                        Women
                      </li>
                    </Link>

                    <Link to="/category/accessories" onClick={() => setOpen(false)}>
                      <li className="px-4 py-2 hover:bg-red-500 hover:text-white cursor-pointer">
                        Accessories
                      </li>
                    </Link>

                  </ul>

                </div>
              )}

            </li>

            <Link to="/about" className="hover:text-red-500">
              About Us
            </Link>

            <Link to="/contact" className="hover:text-red-500">
              Contact
            </Link>

          </ul>

          {/* Center Logo */}
          <Link to="/">
            <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
              FashionStore
            </h1>
          </Link>

          {/* Right Menu */}
          <div className="flex items-center gap-6 text-sm">

            <Link to="/login" className="hover:text-red-500">
              Login
            </Link>

            <Link to="/register" className="hover:text-red-500">
              Register
            </Link>

            <Search
              size={18}
              className="cursor-pointer hover:text-red-500"
              onClick={() => setOpenSearch(true)}
            />

            <ShoppingCart
              size={18}
              className="cursor-pointer hover:text-red-500"
            />

          </div>

        </div>
      </nav>

      {/* Search Popup */}
      {openSearch && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg p-6 w-[400px] relative">

            <X
              className="absolute right-4 top-4 cursor-pointer"
              onClick={() => setOpenSearch(false)}
            />

            <h2 className="text-xl font-semibold mb-4 text-center text-black">
              Search Product
            </h2>

            <input
              type="text"
              placeholder="Search here..."
              className="w-full border p-3 rounded focus:outline-none focus:border-red-500"
            />

            <button className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
              Search
            </button>

          </div>

        </div>
      )}
    </>
  );
}