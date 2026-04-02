import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";




const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d3/cb/86/d3cb8601bc1c553dd0ed745db708ab34.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/83/25/f5/8325f513fa507ae421faacea2ac825b3.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/68/fe/f6/68fef686b8f715724308775b34b10725.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/9b/5f/9e/9b5f9eb3cb294b48e3782d0c9d043d25.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b9/f6/db/b9f6db73cd56530ef2da99531996aec7.jpg ",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/01/fd/cb/01fdcbce0dd5bed3dab6834e96794d50.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/aa/97/f5/aa97f5e8903c657b0ce3a49537cb7513.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/3b/f5/54/3bf554d23ba7368c4f7298dce509cb86.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/88/e4/6c/88e46cddb1e46aafdcb334199d6aff93.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ee/36/34/ee363486ef63686c7657e35b9a109ca0.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/7d/99/ab/7d99ab9fef457af07ad57aeba3002c9b.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/45/a5/98/45a5982a44cb5fcec4f86c294bcb82b0.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/6f/f4/e2/6ff4e22698131f4eaae4c99ae94df0e9.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/26/cc/70/26cc70bfc90ae3fb4de1acf887dd40a0.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b4/92/1d/b4921dc762741ace2442089d4b950830.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/84/0d/a4/840da45105bd51fb9a9071afcd2b0188.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/83/61/81/8361810d08197f3a96ca6d068c2d2a47.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/35/a4/2d/35a42db370341ef7ee78faff550ee963.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/6f/de/33/6fde33c1441197e960802e19358a64e6.jpg ",
  },
];

export default function Polo_Shirts() {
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
             
               <Link to="/polosh" className="bg-black text-white px-4 py-1 rounded-full">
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