import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";




const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/05/02/79/050279020424c6bbdb264da21644baf6.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/50/7c/11/507c11dd5cae613163d93dc9ceb82305.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c9/79/cc/c979cc01fcdee23fc629eb778f6561d9.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/e4/c9/17/e4c9177eaffe2dd870e79ab5afaa728a.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/ce/53/36/ce53368a7085c165f074a484a3a8f19e.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/c7/4a/87/c74a8786f374649d65606e5e1eae1d4f.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/1a/c3/63/1ac363656cdf34132d5ebc702fa64132.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/4c/9c/25/4c9c25e6b3d7590444a441b2817f315b.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c3/af/78/c3af78b56f5c49ef7f5ce2ed09d083ec.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/4c/ec/a2/4ceca26f1fc5addf55292ae172e1ab50.jpg ",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d8/58/44/d8584428efa88ef4da79c013806a11c3.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a5/4b/3f/a54b3f869a5dd07c913753f412f25fb0.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/59/46/ee/5946eeeb287614cd97cb38194afaba7d.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/05/e7/25/05e7258aae3671850622039eb7d86f4a.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b7/05/8e/b7058e4737e64ffe50d1790b49a8dec3.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d8/b5/96/d8b5969d3f787db2aefc2ec84cb256ed.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/5a/04/05/5a040583c600d04f09c4162cfbd93d55.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/aa/c9/82/aac98270ab61b31f9164b24c63ebab9b.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/3c/c9/38/3cc938938e7d66f45a8bed2a94bbd44d.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/a8/93/ff/a893fff4f398117135527efc6b664066.jpg ",
  },
];

export default function  Shoes() {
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
             
               <Link to="/jean" className="hover:text-red-500">
                 Jeans
               </Link>
             
               <Link to="/shoes" className="bg-black text-white px-4 py-1 rounded-full">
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