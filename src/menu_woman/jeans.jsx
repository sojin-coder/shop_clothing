import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/8d/2c/b0/8d2cb041dc8f468ab0b81181d83c0070.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a7/25/4b/a7254ba142fd8c8e93933ffdc8796b22.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/fc/2c/f2/fc2cf26df47e79a18b6a82358f3229e7.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/3a/cd/27/3acd27c9ac5a43872f55847a4e530125.jpg ",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/57/0a/67/570a67b9e93085e6969ba5223aa3023d.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/76/32/67/763267ca4b8a08efe57313966dbeb520.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/9c/e5/61/9ce5617a449618a52c43e7f994a5d671.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/34/28/8a/34288a5f66197222eca70d7f9ee6ed99.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b5/1a/18/b51a18fe923e375481d25e890d9b28c4.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/57/46/e9/5746e9d059d73327f9cfc7d9e249aacf.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c6/3c/cb/c63ccbdea95d16b24fc56a6005baa9e8.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/e7/3d/69/e73d69ef4070ff0e24b2796d3da12760.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/28/7a/e1/287ae160aaf90f31e85cb0a496589c83.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/f1/9a/dd/f19add3a2dc38939648a78276f240af6.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/fc/74/a4/fc74a4ffe915d409544ed8def6c23e90.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a0/f5/d1/a0f5d179d880b400070b55775a5ab981.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/02/a6/a8/02a6a8805c5959e6707a2dbb2802bf01.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/bd/89/83/bd8983bd41fa08c67c0a2956a8d14ddc.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/3d/ea/95/3dea95a691b77d9d97fecf2aafa1e292.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/ed/3e/f5/ed3ef5495873959e09069bb2d7675ce8.jpg",
  },
];

export default function jeans() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm">
  <Link to="/" className="hover:text-red-500">
    All Item
  </Link>

  <Link to="/dress" className="hover:text-red-500">
    Dress
  </Link>

  <Link to="/pantsuit" className="hover:text-red-500">
    Pantsuit
  </Link>

  <Link to="/skirtsuit" className="hover:text-red-500">
    SkirtSuit
  </Link>

  <Link to="/sleepwear" className="hover:text-red-500">
    Sleepwear
  </Link>

  <Link to="/jeans" className="bg-black text-white px-4 py-1 rounded-full">
    Jeans
  </Link>

  <Link to="/tshirt" className="hover:text-red-500">
    T-shirt
  </Link>
</div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-3 shadow hover:shadow-lg transition relative"
          >

            {/* Wishlist */}
            <Heart
              size={18}
              className="absolute right-3 top-3 text-gray-500 cursor-pointer hover:text-red-500"
            />

            {/* Image */}
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-90 object-cover"
            />

            {/* Name */}
            <h3 className="mt-3 text-sm font-medium">
              {product.name}
            </h3>

            {/* Price */}
            <p className="text-red-500 text-sm font-bold mt-1">
              {product.price}
            </p>

            {/* Buttons */}
            <div className="flex gap-2 mt-3 text-xs">
              <button className="border px-3 py-1 hover:bg-gray-100">
                View
              </button>
              <button className="bg-black text-white px-3 py-1 hover:bg-red-500">
                Buy Now
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}