import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/1a/c2/74/1ac2743139e9eb7c31839970b65eadac.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/81/14/ec/8114ec3d0219d0053e3338c5e37efe56.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/f4/60/40/f460401da3d8ce34f6c49a83747a7ac1.jpg ",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/af/b6/b9/afb6b9a50bc4d0a2822f33702f517aa1.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/a6/a0/10/a6a010c62a16c5917cb2aee7b9561bfa.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/f1/67/7d/f1677da34757dfe300a72ffc137be522.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/5a/da/e7/5adae7980fde932a102e9354950ededf.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/32/d4/be/32d4befb1594c2345152afe1235137a1.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a5/e5/c4/a5e5c4dda8401032b012b141e059fba1.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/af/67/ea/af67ea385f9a39a768856340f90547aa.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/71/3f/a4/713fa45ea2f36e18b3414d130d1f40dd.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/93/a4/70/93a470ee066404508a0b1f4fca274910.jpg ",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ea/75/4f/ea754f79c7f63bc94c64d319d3d2fe22.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/dc/72/22/dc722290f888ed4e859329386615d582.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/6b/1f/5b/6b1f5b689df9eded53f5e9fcd4c3541b.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/9c/6b/bf/9c6bbf861aaf9f98eb889c696fdbd63f.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/55/d2/03/55d20325343eb48c3227088d0df3ce09.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b4/0c/05/b40c0590836cd761db5fb9876085e32c.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/bb/c2/2c/bbc22c9d8af993ac21126425c4072b5a.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d9/d4/59/d9d459873ee4b8bdfa2d1a600c2d252e.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/69/67/f7/6967f740a366adfeef2b4d671a7d06ba.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/1b/76/b8/1b76b875fdf86a7340aa66381efad46c.jpg  ",
  },
];

export default function pantsuit() {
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

  <Link to="/pantsuit" className="bg-black text-white px-4 py-1 rounded-full">
    Pantsuit
  </Link>

  <Link to="/skirtsuit" className="hover:text-red-500">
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