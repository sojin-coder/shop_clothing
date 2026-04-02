import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ff/da/11/ffda113a95515b9195513741a57feda6.jpg",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/be/63/5e/be635e4d2955da4edfef0f200ee1cd60.jpg ",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/27/44/85/274485b316ee9946bfd84c98999b5aa2.jpg ",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/6e/98/7c/6e987cdc2c1a642ec8ff33440c8048c2.jpg ",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/4f/3e/ba/4f3eba1082a5d2195eb573074328d065.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/cc/5d/26/cc5d26a7b04387bc0208bfd3660c0dcf.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/fc/2e/c2/fc2ec23853ca61216287272ddea55f47.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/f2/85/0a/f2850aae45ffd93b87cd36f903b54cef.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/8f/d8/b3/8fd8b3648aa0bb3ecfad595657405b6d.jpg",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/f9/23/28/f9232853cb154dc6790c56fb5b664639.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/99/9f/22/999f22d53f582656bf5d7f74fa14620f.jpg ",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/cc/d6/46/ccd646034e7d75f071de39c065780809.jpg ",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/9b/23/35/9b23355a8e63168f849d1bdf64326589.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/cd/15/e4/cd15e4955b9399a9f9e6827e230bc694.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ec/9e/df/ec9edf747c6afa698070444d682b3534.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/f1/f7/20/f1f720b911eef4a6f56b4b71164843c1.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/1d/46/5b/1d465b61e5021f10e2deef72000a216d.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/1a/8b/b9/1a8bb9c9a504bf863400efa75aa80b78.jpg",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/4e/ab/5d/4eab5d137f403fc783fbf6ab279479a5.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a9/ad/cd/a9adcdf4c32a8ee509e9f8dc1bbf6b84.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/6f/7b/7a/6f7b7a57b0b31977f80a16c3a16e0353.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ba/5a/1d/ba5a1d905058e0cf06f0a9c3a6d83a3d.jpg",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/f2/6f/00/f26f0045146570adf59b8296bd3f27b0.jpg",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/65/f2/bc/65f2bc732c774e14b55951d9fdbb13ab.jpg  ",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d8/cb/96/d8cb964715c2902403bcb39eae00dd59.jpg ",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/8e/9d/4d/8e9d4d1447cb3ab26d653e1dfa7986e7.jpg",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/83/1f/56/831f56200e424dc86ee0b5e57ede5891.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/2e/8b/d6/2e8bd66bba5f4f5e77931682e78b1de1.jpg ",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/e6/b8/b9/e6b8b98f3ea51c9e9e34aaec69166b7c.jpg ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/12/14/33/121433ee78cc7d8d8a73e0af6fcbe99c.jpg ",
  },
  {
    id: 31,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/bd/ee/c5/bdeec5143124bc6282db97f37d90f5b8.jpg ",
  },
  {
    id: 32,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d2/79/ce/d279ce3459f849f3b3518521e093b5e5.jpg ",
  },
  {
    id: 33,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/6d/7d/d1/6d7dd156981d4698cd50683c982d64cd.jpg  ",
  },
  
  {
    id: 34,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/73/bc/0a/73bc0a9169bab2dbfb1426df7cf419c8.jpg ",
  },
  {
    id: 35,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/43/2f/bc/432fbc3cc474c2c11deba98527edd7cd.jpg ",
  },
  {
    id: 36,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/65/4d/fb/654dfb0421e278eb97f66544aee6b2af.jpg ",
  },
  {
    id: 37,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/5d/22/d4/5d22d476cb886275ed657aa3b6598285.jpg ",
  },
  {
    id: 38,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/1e/04/af/1e04af104d9e606f480ad19f046a6d23.jpg ",
  },
  {
    id: 39,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/23/b4/0b/23b40bd54d9108143d4dfd37f9ded485.jpg ",
  },
  {
    id: 40,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d0/8c/24/d08c240dda8a2173ea3c508ad09bc2ce.jpg ",
  },
  {
    id: 41,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/94/ab/1a/94ab1ac1c2bfdd53a948284d77c1ed8e.jpg",
  },
  {
    id: 42,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ab/23/b0/ab23b07fb6f9e3f4ae4a7c98201945c9.jpg ",
  },
  {
    id: 43,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/9b/30/cf/9b30cf4dab8d7f10a51e35fa88998e25.jpg ",
  },
  {
    id: 44,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/56/93/06/5693067d517d1f477c3e11db6864c855.jpg ",
  },
  
  {
    id: 45,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/d9/15/6b/d9156b4403d49d62f7fe89d94b9e05f9.jpg",
  },
  {
    id: 46,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/c7/a5/95/c7a595e1a20bf9102e52afdbbaf934d1.jpg ",
  },
  {
    id: 47,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/b1/fb/2d/b1fb2d6b178bb14ceadc142786f30cbe.jpg",
  },
  {
    id: 48,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d1/71/80/d17180685c01f4fbc9a366f16a40ec37.jpg  ",
  },
  {
    id: 49,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/1e/3b/18/1e3b18e72e6e6a58ed87c1f5cfcae58b.jpg ",
  },
  {
    id: 50,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/40/2f/de/402fde0d49c045a2ebc06483ed83c80c.jpg  ",
  },
  {
    id: 51,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a9/a2/c5/a9a2c5ad14454c5452742af122490107.jpg ",
  },
  {
    id: 52,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/37/c6/91/37c6913c34751639eede453b273d49aa.jpg ",
  },
  {
    id: 53,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/40/05/a3/4005a37baf1afcf810a190179997990d.jpg ",
  },
  {
    id: 54,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/3f/1a/de/3f1ade019f191b1b8adbed6dcc038144.jpg",
  },
  {
    id: 55,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/da/a2/81/daa281832ecbe16e7a3567f70d395ff5.jpg",
  },
  {
    id: 56,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/47/10/e6/4710e6744efddad3817ef829a7efb656.jpg",
  },
  {
    id: 57,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/23/c9/ff/23c9ffe39e30f915d0896ddb47c8bdf6.jpg ",
  },
  {
    id: 58,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/3a/ad/ae/3aadaef820b00ba46374cd53b8f9f939.jpg ",
  },
  {
    id: 59,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/ce/95/c4/ce95c496c1cc4aed1df242cde9cf612e.jpg  ",
  },
  {
    id: 60,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/61/1e/8f/611e8f94b5bff912234d2fa38186d12e.jpg",
  },
  
];

export default function accman() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm ">
           <Link to="/allacc" className="hover:text-red-500">
             All Item
           </Link>
         
           <Link to="/accwoman" className="hover:text-red-500">
             Woman
           </Link>
         
           <Link to="/accman" className="bg-black text-white px-4 py-1 rounded-full">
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