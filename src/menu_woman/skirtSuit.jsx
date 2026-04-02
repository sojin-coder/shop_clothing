import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";


const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/2a/21/cf/2a21cff4c3a7ad4d31f5ea4bd2051a3a.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/0f/2e/76/0f2e76140753da59066943be39b30ad3.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/24/f2/75/24f2752bd5b2d18beafde9395aa7997f.jpg ",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/9c/0d/ab/9c0daba98f61f39cb67bf272f6242392.jpg ",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/86/aa/6f/86aa6f5b8870c7e4b726c7cab0166152.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/90/88/6c/90886cbe654ec6deac272c1f2c35bc96.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/4b/35/ae/4b35ae1f1d4f334f7a120d91c856ef76.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/54/3b/77/543b7701cd6cf7793e4c8acb07cf3cc5.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/30/35/cc/3035cc36c16dab14773c66176fbc8956.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/17/af/99/17af9906fcda79d053da127d3eb6807a.jpg ",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/f4/7b/57/f47b57757209a28308edd3694ec7fad6.jpg ",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/9d/69/c2/9d69c241b019fb36a246da47a8055043.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/7e/b3/bc/7eb3bc5a808121d3048316a92ff90da5.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/c6/3c/fa/c63cfa7ce6204da25dbeb00a86817a4e.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d5/20/0f/d5200f02447454b46317babfa382d082.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/34/06/fa/3406fa42f38745331a6324ea12d8e8eb.jpg ",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b9/bf/af/b9bfaffee0f3824144b03fe3ab63c643.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c2/46/a6/c246a698c4c59692dcb22d449f9cf57f.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/94/97/a6/9497a600cb8d5d5a2cafecbcdfc25906.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/9e/74/33/9e743324a92f3ff216409477147c0994.jpg ",
  },
];

export default function skirtSuit() {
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

  <Link to="/skirtsuit" className="bg-black text-white px-4 py-1 rounded-full">
    SkirtSuit
  </Link>

  <Link to="/sleepwear" className="hover:text-red-500">
    Sleepwear
  </Link>

  <Link to="/jeans" className="hover:text-red-500">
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