import React from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";


const products = [
  {
    id: 1,
    name: "Blue Beach dress ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/72/e5/d5/72e5d59a9ab12b6e5dbf7dc372d32e61.jpg",
  },
  {
    id: 2,
    name: "Blue Dress - Alexander",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a4/9f/c5/a49fc52a0672e21ed5a2435fd04cbbf1.jpg",
  },
  {
    id: 3,
    name: "Bodycon Dress",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/c2/85/9c/c2859c1670de4da5b89cfae803540956.jpg",
  },
  {
    id: 4,
    name: "Neckline Mini Dress Casual",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/8a/41/1d/8a411dea6f3964e0644e162b5b9d19d6.jpg",
  },
  {
    id: 5,
    name: " Emerald Velvet Elegance",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/86/49/b0/8649b0c2c2f6abfb0dda369a027c2fd3.jpg",
  },
  {
    id: 6,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/94/a8/a3/94a8a3eb248037749b415a5523dcef93.jpg",
  },
  {
    id: 7,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/cf/c6/61/cfc6615e4c3d96531f7bd8e69b9a13ee.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/f9/43/af/f943af2b1b3888921e0c92ce7c70cb1b.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/a4/91/62/a49162f0603acc8f7a50589f741cb21d.jpg ",
  },
  {
    id: 10,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/f2/aa/71/f2aa718aa862be998b7904b1a6e32be9.jpg ",
  },
  {
    id: 11,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/41/11/20/411120efc8eff243aceb384da5303ed9.jpg ",
  },
  {
    id: 12,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/7c/a9/a0/7ca9a0e46d91387f659a08a001e270b8.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/5a/b7/9e/5ab79e6f31aed63673b4947728587bb2.jpg ",
  },
  {
    id: 14,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/b1/68/f3/b168f3a50af5a292dfbb8544ffc3403d.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/0f/56/44/0f564494d5bf43a0f0aaf2743f746bca.jpg",
  },
  {
    id: 16,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/1b/fd/e6/1bfde65cb467da9cb1de6b548c072818.jpg ",
  },
  {
    id: 17,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/d5/99/09/d59909d0dfb7a489e4251e8a54cad237.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/4f/7e/78/4f7e78deeebe37ce2b97578641ca1426.jpg ",
  },
  {
    id: 19,
    name: "",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/24/03/b2/2403b27eb6c51444ad33fe99697e6e10.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/a1/4d/61/a14d613e46589d8efaeff92b8e424b78.jpg ",
  },
  {
    id: 21,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/87/ea/44/87ea44c039dbaccd962b0e271830b624.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/88/20/d5/8820d5c5d040a055438aff2979ffcfb2.jpg ",
  },
  {
    id: 23,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/0e/c6/58/0ec6583a05b94d107b16fedaed670894.jpg",
  },
  {
    id: 24,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/2b/36/f8/2b36f8399583ae3d6344bfb9a8737131.jpg ",
  },
  {
    id: 25,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/9e/84/38/9e84382a09c4f4eb12ea7ffd0114b00e.jpg ",
  },
  {
    id: 26,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/a4/a3/be/a4a3bee6b4f802374430b6149bdb4080.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/0a/37/b6/0a37b632c3e5bc27c5346c0aaf064a18.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/3c/0c/49/3c0c493dadda36e33cc935e491fb8cc9.jpg",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/d9/6b/3b/d96b3b9d1b23795a2661428e0ee96d32.jpg ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/38/a5/72/38a5720147b1fd41ce7000caa242e423.jpg ",
  },
  {
    id: 31,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/cc/bc/4f/ccbc4f5a3bdbc1c163352f2db1857db7.jpg",
  },
  {
    id: 32,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/32/ff/70/32ff7078ae5b9fa33062cf92e08acd51.jpg  ",
  },
];

export default function woman() {
  return (
    <div className="bg-gray-200 min-h-screen py-10">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm">
  <Link to="/" className="bg-black text-white px-4 py-1 rounded-full">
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

  <Link to="/tshirt" className="hover:text-red-500">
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