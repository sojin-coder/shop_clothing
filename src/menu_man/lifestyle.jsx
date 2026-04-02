import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/bf/42/70/bf4270a7d885acc0d5e9fcf1dba3da7a.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/4d/1a/8e/4d1a8e3c667b5f932e1b26130e067c81.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/66/46/98/66469894ca2c16fb92497102bda831f2.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/2e/60/33/2e6033ebc266b534f9eeba9942b35612.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/96/6b/e4/966be4614b586b83d25774807b273775.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/85/1a/9d/851a9d405b43a9233d81cac2dc841b7f.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/1a/7d/83/1a7d8344413df0978f03947fde460e50.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/e3/7b/9d/e37b9d6e5ed528d8f6ee27e6ed447e68.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/51/a1/b2/51a1b2c252e2cc197834effb0f8a021f.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/1f/98/95/1f9895a8bc4a888cd3c6c5bb9954eaf2.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/ea/20/00/ea2000bd670bf11cc638ae5f2f233e94.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/eb/a0/fb/eba0fbacd7c3b981a4888f146456b73b.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/83/1e/dc/831edce57a5861e3834130abd5b272f1.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ff/64/07/ff640701668c886a76531fb2c668adfd.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/be/e1/94/bee19401df9dfed2ff8ffb3dce220a22.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/e1/68/59/e16859ff55ba7043584d27d9cd2a7cca.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/e0/ad/30/e0ad301c60b4a232eb516a71d9e2a386.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/cc/1d/9d/cc1d9d5825827dc60f755390f2d98e5f.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/9e/4f/31/9e4f3137214afc85c84e23bdca132745.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/97/df/7a/97df7a79fa85b962b913a024913d4034.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/9a/9d/56/9a9d569425c966ad9e6e3431ed29125b.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/52/fb/93/52fb93897f4c63c676dea98ee893936b.jpg ",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/5b/25/7d/5b257d03161a662aa1326d1bd407938a.jpg ",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/43/c1/9c/43c19c6a4eaa20a2ff7ccb4a6df46e29.jpg",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/1d/fc/43/1dfc431f19241cbffa19225a0807bbaa.jpg",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/99/5c/a4/995ca41b5cc3f7a8a34f10362afcb615.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/22/52/79/225279258b6e61e290951a5dad0b72e6.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/66/41/48/664148a0157162c55e2c0c5d11bc0002.jpg ",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/12/32/2f/12322f5db199eb835b9ed8bc948fa3ac.jpg  ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/96/f0/c9/96f0c9835184dcde2a315966936650fb.jpg",
  },
];

export default function lifestyle() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm ">
               <Link to="/all_item" className="hover:text-red-500">
                 All Item
               </Link>
             
               <Link to="/ls" className="bg-black text-white px-4 py-1 rounded-full">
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