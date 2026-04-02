import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";




const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/84/03/d9/8403d9ab11f4a3c2187bf921df12d330.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d5/04/3e/d5043e5446e357324a1a2d0948b325c7.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ee/15/3e/ee153edddac63236794a876b415a498d.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/90/02/f6/9002f61fb9b1c18c561ea734ee49c1b3.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/08/9b/b0/089bb01f45308cc6275955be4425798c.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/ba/32/cf/ba32cf28dc691980b2c9f06695f7e01b.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/da/68/75/da68753d564b4ef81419410a1f89d300.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/0c/94/be/0c94bede318568f0fed6642386e681b6.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/c4/e3/c2/c4e3c237e7e1173cee201a815de1ae31.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/4a/15/f2/4a15f21f73ae738d2e015247c2a1f5d7.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/15/c7/21/15c72138d44437d25e5c3a0c120be79c.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/b8/a6/0b/b8a60b8015a2ca3fa37dd4f89aaeb2ff.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/b6/2a/06/b62a06faa037e7bcf59421a0c5b6999b.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b5/aa/50/b5aa5004cb2ea963afc0c8f10abc8a31.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/37/72/20/37722023afa3a83c15a95f561c8ef8bb.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/43/2e/c0/432ec02955efe010841e31a21a87f60d.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/16/30/77/163077567ed647a913b4be25c5fe5417.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/da/b7/eb/dab7eb5226153a017377e4d04362d3b4.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/86/83/6f/86836fb5906420439d7b42c1a0f2cb60.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/fb/73/2c/fb732c0a782a6aaef45010e8743414b8.jpg ",
  },
];

export default function Jeans() {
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
             
               <Link to="/t-sh" className="hover:text-red-500">
                 T-Shirts
               </Link>
             
               <Link to="/polosh" className="hover:text-red-500">
                Polo Shirts
               </Link>
             
               <Link to="/jean" className="bg-black text-white px-4 py-1 rounded-full">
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