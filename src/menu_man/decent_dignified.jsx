import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";




const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/0b/bd/83/0bbd831d2871ace67305d716f60545d2.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/15/e8/66/15e866ddd05b0f7b80a4d70168ad73e9.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/86/6f/d7/866fd720f31566fad341c4b2f79e5b5d.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d9/e4/cd/d9e4cd806b816e24bc4b80cd4c7acd65.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/f6/29/dc/f629dcd7dd012dbfb809a38ba36e0d1d.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/18/12/28/1812281e59026b21ab92e7fca1b40516.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/b1/d2/80/b1d280dc9e42ba43defdf2492a1dcbc7.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/07/85/7c/07857cc609f7e5a7d1e516eaa96503d2.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/14/e7/15/14e715a4e25743f15ac26eb5b2c03db2.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/8e/6b/74/8e6b7449ccf84fb11ac1568e1b96c0a7.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/9f/05/7a/9f057ad9638e30bf18c81cdfbbddd716.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/bb/d9/34/bbd934d3463ffd2acf2a3237006b8bd6.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/86/3d/98/863d98e85e577ee505c898f0f0093d0a.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/4a/05/04/4a0504a927c9dfb7e1ff59864f9349c0.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/31/ba/2b/31ba2b365a762ea51aa4a5704dbd3617.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/05/eb/84/05eb844de9c42e092e40c86447a5072c.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/63/9a/fd/639afd60236192937140f908b2215953.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/05/d5/c6/05d5c6a06653944b696b9aad196edb1f.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/1d/bb/f2/1dbbf22234238cbd188de14dc8a97668.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/84/a6/54/84a654bf02e2b111b9ee3da44cc88887.jpg",
  },
];

export default function decent() {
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
             
               <Link to="/dedi" className="bg-black text-white px-4 py-1 rounded-full">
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