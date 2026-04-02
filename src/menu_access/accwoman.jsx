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
    img: " https://i.pinimg.com/736x/03/38/b7/0338b7938783b521b1318a298de9c98b.jpg ",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/69/ff/82/69ff82c5dcb1f526d1477c73c929e949.jpg",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/9f/ce/96/9fce96c180221511229fc5e9272f24e1.jpg  ",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/38/73/77/387377d5f9d27bc85c806bf3a0f39cf7.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/09/35/1f/09351f7e11ae25551f58a0d875374f45.jpg",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/2f/ad/4d/2fad4db7262e407d8b81e4861900ad54.jpg ",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/1a/28/f5/1a28f53bb242ae4a1444597bcbc3dc7c.jpg  ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/66/93/af/6693af09550c2a200b8cef56ffe68ba0.jpg ",
  },
  {
    id: 31,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/5a/82/85/5a82858d3af3fcbb2d1c29a583b7a16c.jpg",
  },
  {
    id: 32,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/f7/18/9c/f7189c976260fe4565301d9f2249f658.jpg ",
  },
  {
    id: 33,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d7/55/f7/d755f742a6629927eb1aae5375a8ac69.jpg ",
  },
  
  {
    id: 34,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/05/dd/f8/05ddf80453a4214ec1fe37a891406253.jpg ",
  },
  {
    id: 35,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/00/d9/dd/00d9dd93a739be2358d79bc55d885cf2.jpg ",
  },
  {
    id: 36,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/0b/6d/8b/0b6d8bd20f68805376fc982aed862576.jpg ",
  },
  {
    id: 37,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/be/ea/dd/beeadd06f93d98d2a8b2599f26dd84a6.jpg",
  },
  {
    id: 38,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/f9/54/2f/f9542f870c0140394b27083508c52a4c.jpg  ",
  },
  {
    id: 39,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/de/8d/b9/de8db9ee62df59534872dbbc3b3c95a6.jpg ",
  },
  {
    id: 40,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/0d/c5/e1/0dc5e1a655bc3c21b13b325677e6b23b.jpg",
  },
  {
    id: 41,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/33/8c/1d/338c1d14fb96768ee8f936689917e091.jpg ",
  },
  {
    id: 42,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/19/27/a6/1927a606f4e9cb2767064e8ae1cfe957.jpg ",
  },
  {
    id: 43,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/53/b1/01/53b101af0ce3c0ca7e9e66e0d718bdac.jpg ",
  },
  {
    id: 44,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/5d/8b/25/5d8b25837acfebf8bb006b89f5ddaefd.jpg ",
  },
  
  {
    id: 45,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/f5/b7/b4/f5b7b43ce71d0ba64772747b0339c7a4.jpg ",
  },
  {
    id: 46,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b3/06/2d/b3062d7df30e30cb1303f08d3429ba49.jpg  ",
  },
  {
    id: 47,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/0a/0c/dd/0a0cdd09b7ba8f15a37116b5118b61a6.jpg ",
  },
  {
    id: 48,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/3c/a9/a6/3ca9a670b4304b462b46ab08fadd37cd.jpg ",
  },
  {
    id: 49,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/b8/b1/13/b8b1138ff888b1be93fb2836b77d4b7a.jpg ",
  },
  {
    id: 50,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/d1/7b/c8/d17bc89ec16b4f888fd4a001a90b34eb.jpg ",
  },
  {
    id: 51,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/e3/df/5f/e3df5fbc5df58ba9a386d9b90cefabc2.jpg ",
  },
  {
    id: 52,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/25/d4/fb/25d4fb5db3b50bd729fd1a6079a6cc7f.jpg  ",
  },
  {
    id: 53,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/ac/27/b6/ac27b65151a84be3bebbb78f425dcdd4.jpg ",
  },
  {
    id: 54,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/6a/04/00/6a0400011d01dbb781c0d6605945c3ff.jpg ",
  },
  {
    id: 55,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/1200x/69/72/df/6972df429336fe56305c01f1310767e1.jpg",
  },
  {
    id: 56,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/00/50/3a/00503aed77a2ec305a9107bad9380bc3.jpg  ",
  },
  {
    id: 57,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/9a/cf/f7/9acff74b1557e0b003c78e19f5692bae.jpg",
  },
  {
    id: 58,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/b9/fe/eb/b9feeb94584496f6977a210b30e9f76b.jpg ",
  },
  {
    id: 59,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b1/d7/c9/b1d7c97d30ec8a3f70f2bdd366972555.jpg ",
  },
  {
    id: 60,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/bb/0d/3c/bb0d3cf785799e48a08ff49f227f1fa8.jpg ",
  },
  
];

export default function accwoman() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">
      {/* Category Filter */}
      <div className="flex justify-center gap-6 mb-10 text-sm ">
        <Link to="/allacc" className="hover:text-red-500">
          All Item
        </Link>

        <Link
          to="/accwoman"
          className="bg-black text-white px-4 py-1 rounded-full"
        >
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
            <h3 className="mt-3 text-sm font-medium">{product.name}</h3>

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
