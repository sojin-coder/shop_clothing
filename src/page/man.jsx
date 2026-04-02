import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";


const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/63/9a/fd/639afd60236192937140f908b2215953.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/fe/ff/42/feff42609c8685096043e36ab2183cda.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/36/cc/68/36cc68002a72b3cf394579b247696a4e.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/75/46/98/754698161cd790c709b4cbed9f094bc6.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/39/ce/29/39ce29239fcc668298b32d0b8ca50513.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/9d/c9/30/9dc9303e719ed1fbcbb214e67687b275.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/af/66/61/af66619ccc67b875130f47487c313c23.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/1c/89/24/1c8924911f65e9e2cd455a206eff2bec.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/e1/84/e3/e184e30649003e130ae00a33b9544010.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d9/5e/a1/d95ea1c136799fa5b561b60dfc05462b.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/2c/53/0f/2c530fc3eaf2bbd0e4e6960e3cf64235.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/5c/40/16/5c40166a10a8cf039dd358e7a8d8104f.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/c4/fb/51/c4fb51fedf7fbc6154080999f6b9fec4.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ed/7b/85/ed7b85e1b3053db7288613ec494f888c.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/e1/0e/c9/e10ec91504c6b5bc0f5dc109ca54f960.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/8f/7e/8e/8f7e8e161ce76a56e2d67e31a8bd1a83.jpg ",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/16/17/f0/1617f036ed847b875e6aa69f698dc63b.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/8a/0f/ab/8a0fab7d3dfea036e029859e6c2a8079.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/73/0a/02/730a02f950a5541e494f738b00d616fb.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/ad/4b/2ead4b20316464643b3cb46820e199df.jpg ",
  },
];



export default function man() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

     {/* Category Filter */}
          <div className="flex justify-center gap-6 mb-10 text-sm ">
       <Link to="/all_item" className="bg-black text-white px-4 py-1 rounded-full">
         All Item
       </Link>
     
       <Link to="/ls" className="hover:text-red-500">
         Life Style
       </Link>
     
       <Link to="/dedi" className="hover:text-red-500">
        Decent Dignified
       </Link>
     
       <Link to="/t-sh" className="hover:text-red-500">
         T-Shirts
       </Link>
     
       <Link to="/polosh" className="hover:text-red-500">
        Polo Shirts
       </Link>
     
       <Link to="/jean" className="hover:text-red-500">
         Jeans
       </Link>
     
       <Link to="/shoes" className="hover:text-red-500">
         Shoes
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