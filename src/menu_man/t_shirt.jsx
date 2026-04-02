import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";




const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/05/ce/5f/05ce5f9c816a27d04af12b5a9cf345fc.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/73/96/b1/7396b14b4c675ede76235dd05bcc13ac.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/3e/be/b2/3ebeb2e2ac84ccd77b81123a062a5706.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/e5/5b/9a/e55b9a2c78227d8abd2ddc072f0d90c7.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/d0/27/38/d027386eb9cea4d2de561a83b26c0dc8.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/b9/63/25/b9632589a0c79be0dd6410809946168e.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/34/61/47/346147aa423abac7a2ec437ae951d49b.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d3/82/18/d3821890dc2e16243b589a4f5e5d2e3c.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a8/34/57/a834570c011ef4067e11dbe6121abc71.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/58/e6/62/58e662da999750e026fe07ac3c4c710f.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/23/12/17/231217f47c32f50ae0d89030d91d6032.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/92/64/07/926407bf0e37ede57595ac34cc5e9acc.jpg ",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/16/fc/fb/16fcfbda1c9d5a9dc7b9babb0af00f40.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/42/e8/79/42e879a8ac1f8919fc58512ea437a6f1.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b1/07/28/b107282d20347a9ff63a41811ef9a161.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/89/f1/fc/89f1fc7720b0984f59fae5de252cd4af.jpg ",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/1d/b8/10/1db810bc7ff9f5aa2f21fe7b35059901.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/82/00/85/820085b73b41e0e2b2c47888ec8c6b19.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/99/f7/99/99f7995a636e22c03f7e3ba0f2075d04.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/4a/d9/d5/4ad9d56326141aef626b3d074b85215e.jpg ",
  },
];

export default function t_shirt() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm ">
               <Link to="/all_item" className="hover:text-red-500">
                 All Item
               </Link>
             
               <Link to="/ls" className="hover:text-red-500">
                 Life Style
               </Link>
             
               <Link to="/dedi" className="hover:text-red-500">
                Decent Dignified
               </Link>
             
               <Link to="/t-sh" className="bg-black text-white px-4 py-1 rounded-full">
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