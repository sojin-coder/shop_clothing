import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";



const products = [
  {
    id: 1,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/1b/e0/06/1be006e42074d35643c2edcd8b80086a.jpg ",
  },
  {
    id: 2,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/3d/39/10/3d39100c0f597e5351190a32efed66eb.jpg",
  },
  {
    id: 3,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/8c/c0/97/8cc0972de250a420940af147c94f4e6c.jpg ",
  },
  {
    id: 4,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/28/48/f1/2848f1d725cc24159c04dc456253246b.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/02/70/b4/0270b44a9d36d65cd8456026a52ee853.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/46/64/d6/4664d6b408f79c2262d789f1fe207897.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/32/af/5c/32af5ce784f4446c8bd8ec7237111ac5.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d7/23/f8/d723f8593e8f4da342cf397289037616.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/48/2c/02/482c02d8297831267afd7fc053474513.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/15/f9/06/15f906938c0db5b69d42ee39988c2b9b.jpg ",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/88/5c/b3/885cb3ffc80ff914a46d84effd1e23e1.jpg",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/bb/55/57/bb5557cc623cc0e1c295c681860863b2.jpg ",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/5a/e5/f4/5ae5f463320d91ed610b2f3806fb8253.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a7/f3/06/a7f3066c9e152fe594675cffd136efe1.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/f4/4d/4e/f44d4ef778daf739a167cc34c1289c0a.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b3/3f/b9/b33fb97104fe57a9b2c093f6e0b857ec.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/83/5d/9d/835d9d5a88447dbba76846bce9d2bd46.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/ff/09/b8/ff09b8f77cc940dcd8b9782b42c508ac.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/42/8d/fb/428dfb1e3d23fa5b022393a7c46199ac.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/8a/09/2b/8a092b8035a1f9852b464cc51748fb8e.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/83/d5/d3/83d5d30eb6e2e5c93847b0d2d45e442e.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/6e/c4/04/6ec404b10a34d8c323050407e02d3790.jpg  ",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/48/f5/6c/48f56c6d04141937326475b952305361.jpg ",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/b0/0b/55/b00b55df8916ecd4d289e14e78103418.jpg ",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/04/0f/ba/040fba7f506161d7131cb234eda2843c.jpg  ",
  },
];

export default function T_shirt() {
  return (
    <div className="bg-gray-200 min-h-screen py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm">
  <Link to="/" className="hover:text-red-500">
    All Item
  </Link>

  <Link to="/dress" className="hover:text-red-500">
    Dress
  </Link>

  <Link to="/pantsuit" className="hover:text-red-500">
    Pantsuit
  </Link>

  <Link to="/skirtsuit" className="hover:text-red-500">
    SkirtSuit
  </Link>

  <Link to="/sleepwear" className="hover:text-red-500">
    Sleepwear
  </Link>

  <Link to="/jeans" className="hover:text-red-500">
    Jeans
  </Link>

  <Link to="/tuxedo" className="bg-black text-white px-4 py-1 rounded-full">
    T-shirt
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