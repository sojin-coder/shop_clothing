import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/61/8e/86/618e86914fcb22d4ef7199e0874ca8b6.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/16/8b/4b/168b4b9668559711ca4b59af9ef1e1ca.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d9/e6/11/d9e611ad133dfcd62e9dd78354bbb50a.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/aa/17/5b/aa175b0d5a64139e19ce1b89b9364f26.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/9e/10/76/9e10760211beff5a274030b94279c678.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/79/e0/5d/79e05d9b0d39cce6f347c18d9dfe82f7.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/ee/77/cd/ee77cd969e122c5504e1ccbb65a6d719.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/c2/8e/ee/c28eeec28edef252aefe9238e98c4283.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/c1/02/92/c1029282bae1b493a1b145880a032fd8.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/88/09/2e880945529a20affbffd656c4c03af9.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d5/33/81/d533813576af58830995b7d9fbb7da40.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/63/d5/94/63d594c7ac9c451aa587778f21feb370.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/74/b9/21/74b921404f0fe5d136d0b254a04ed576.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a7/79/d2/a779d233b7ce72e3f886fb1932c67a47.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/7b/95/9c/7b959c92b6d3462e0eb16436a9972688.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/99/ba/14/99ba14b75fcbb7fede816a6e30111bcf.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/cc/1a/01/cc1a01a9bbbc46d6f4b4061bce8c34fa.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/89/0e/27/890e270c7612103e62984aefdb029bbc.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/93/64/c4/9364c4139ba6e0478c74805c9be00944.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/85/f0/b4/85f0b496df7c9cd36b41883381421711.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/3b/8c/69/3b8c69c34d0d9b9cf1c78d300226f210.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/3c/94/84/3c9484fd35edd379661c4c2ba56bf285.jpg  ",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/b3/4f/86/b34f86ed0e415af0c8ed7bd9dd05d309.jpg",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/3e/8b/41/3e8b41a2d8b089c508c0a68916aa7563.jpg ",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/cd/15/e4/cd15e4955b9399a9f9e6827e230bc694.jpg ",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a6/02/22/a60222f10c9e0c327c68928d812c98aa.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/6c/85/81/6c8581f941053bb2d549263cec905523.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/47/7c/0d/477c0d3b9ce963d7a9645220e0173698.jpg  ",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/c7/9c/95/c79c95f3a6dfb7e03ee6d371a13b5a04.jpg  ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/fc/2e/c2/fc2ec23853ca61216287272ddea55f47.jpg",
  },
  {
    id: 31,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/0a/cf/53/0acf53d9503fa521d9bd3652875dd9e7.jpg  ",
  },
  {
    id: 32,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/37/cc/78/37cc780e522483789baae3ef48104b57.jpg ",
  },
  {
    id: 33,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/64/7c/ad/647cad16ede10f3ac32e84c8f14831e9.jpg ",
  },
  {
    id: 34,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a4/d7/fc/a4d7fcff8e33800fbcceab16e0600f08.jpg ",
  },
  {
    id: 35,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/ab/23/b0/ab23b07fb6f9e3f4ae4a7c98201945c9.jpg  ",
  },
  {
    id: 36,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/62/18/62/621862bc88b612f729322b3d1e1ad077.jpg",
  },
  {
    id: 37,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ab/f4/52/abf452a96abdb815f97a5027a0e23520.jpg ",
  },
  {
    id: 38,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/c1/ce/a4/c1cea4ccbe93e24a807d26c9ecaa66ed.jpg ",
  },
  {
    id: 39,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ee/99/0e/ee990e10b32dfc0584f1d1ac10710b4f.jpg ",
  },
  {
    id: 40,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/8e/cd/b1/8ecdb19e8663cb82a6805c4130d4dd3f.jpg ",
  },
  {
    id: 41,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/ba/1c/69/ba1c69b4c8573110957de28789fc3ca6.jpg",
  },
  {
    id: 42,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/52/0c/dd/520cdde14dbd3b3c19ee827751171a29.jpg ",
  },
  {
    id: 43,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/6c/62/33/6c623319c3a469448c7900ddba697202.jpg ",
  },
  {
    id: 44,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ac/bf/3a/acbf3aa775eecfe9cea583de54e5acc9.jpg ",
  },
];

export default function accessories() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm ">
           <Link to="/allacc" className="bg-black text-white px-4 py-1 rounded-full">
             All Item
           </Link>
         
           <Link to="/accwoman" className="hover:text-red-500">
             Woman
           </Link>
         
           <Link to="/accman" className="hover:text-red-500">
           Man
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
                         size={35}
                         className="absolute right-5 top-5 text-white bg-[rgba(0,0,0,0.5)] p-2 cursor-pointer hover:text-red-500"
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