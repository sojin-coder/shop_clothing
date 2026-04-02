import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/05/96/93/05969322d8c26419a6c5bfbc57a2ede8.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/cc/eb/d8/ccebd834087ae74900e03bd953b20607.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d1/77/d2/d177d226818b02e2afe5b65df108716f.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/ae/aa/24/aeaa247439dc83a478a18f5114dae8be.jpg ",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a8/16/bc/a816bca1591fe733c58c81c10d64f759.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/56/dc/ea/56dcea7a2abe435ff6d3aac7df537426.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/63/fd/eb/63fdebdd137cb224afbeb56f478b31a1.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/37/fa/cb/37facb7030e6f7e8edbfa079b2134e7a.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d9/95/74/d99574804d06a90484cd384fef476fbb.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/e5/b5/db/e5b5dbfb236d9f739066dd9fb6b5edd9.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/44/96/7b/44967bae53a047bb6ac49d402dafd692.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/f1/d8/06/f1d8069cea8eee362e49802ae0142a21.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/c4/27/50/c42750f9f9a2861b41070358111ba623.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/8d/1e/72/8d1e72896ac4598ac981c944feba106e.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d4/b4/7e/d4b47e3d6fc3ab10990d69f4585bc342.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/32/67/97/326797e502799255308088ef747dcf33.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/0b/02/a5/0b02a5b781b994c2f91a50ec8628b346.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c7/94/f9/c794f9b0463c17f840c305430e4f02ed.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/07/c9/55/07c9559d327baf6f9a13cf0f3895101e.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/10/1e/80/101e80bfb0099f1960dbceef34720c88.jpg ",
  },
];
export default function sleepwear() {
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

  <Link to="/sleepwear" className="bg-black text-white px-4 py-1 rounded-full">
    Sleepwear
  </Link>

  <Link to="/jeans" className="hover:text-red-500">
    Jeans
  </Link>

  <Link to="/tuxedo" className="hover:text-red-500">
    Tuxedo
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