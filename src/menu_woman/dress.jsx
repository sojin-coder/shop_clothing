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
    name: "Buy The Latest Trends",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/75/5e/4d/755e4d433e98da7b78f79b2d78082cbc.jpg",
  },
  {
    id: 7,
    name: "Damen elegantes kariiertes ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/48/c9/e9/48c9e9159ab8a83a46220128b6b6acf7.jpg",
  },
  {
    id: 8,
    name: "Damen elegantes kariiertes blue  ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/1b/aa/23/1baa23ad1bc7e6cb4033f4dedfbea6ac.jpg",
  },
  {
    id: 9,
    name: "Damen elegantes kariiertes red ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/29/46/26/2946267615a43ddfa324814f1c16d2cf.jpg",
  },
  {
    id: 10,
    name: " Sleeve Short Dress",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/ce/ee/14/ceee14192abe9455cd7d02708b3a2777.jpg",
  },
  {
    id: 11,
    name: " Fashionable dress",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/ea/e1/4e/eae14e5ef72c1b73bf31fa85e8f45a0d.jpg ",
  },
  {
    id: 12,
    name: "Vestido Chique e Lindo ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/3d/82/13/3d8213997b2d8a458c86aa65772fdb0b.jpg ",
  },
  {
    id: 13,
    name: " Elegant in Emerald",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/e3/28/90/e328907308222bbbe4728214c3f5a67d.jpg ",
  },
  {
    id: 14,
    name: " Elegant Ruffle Mini Dress",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/77/41/34/774134d1af0c75de4008634ce4578de5.jpg ",
  },
  {
    id: 15,
    name: "Elegant Rokoko dress ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/1f/37/a1/1f37a19eb23832a16f8581bcb44e96a2.jpg",
  },
  {
    id: 16,
    name: "Floral Print Spaghetti Suspender Dress ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/42/80/68/428068d728ce42a5c5beaa7c7a66ad4f.jpg ",
  },
  {
    id: 17,
    name: "solid strapless top ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/94/76/07/947607d57557c168fd502d532604fd90.jpg",
  },
  {
    id: 18,
    name: "Burgundy chic dress ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/8a/45/63/8a456393bdd0f36ecb6c9b9ccfc42d0b.jpg",
  },
  {
    id: 19,
    name: "Tulle A-Line V-Neck ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/2a/a3/23/2aa3236c46244365bacc0f2eadb6b0a1.jpg ",
  },
  {
    id: 20,
    name: "Women's Black & White Color Block ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/76/54/d2/7654d2c746559781aabe72fd0ba25a5c.jpg ",
  },
  {
    id: 21,
    name: " SHEIN black",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/c0/8d/18/c08d18662957d32133659a3ed3d4ed0e.jpg ",
  },
  {
    id: 22,
    name: "Autumn Fake Two Dress Women  ",
    price: "US $14.07",
    img: "https://i.pinimg.com/1200x/57/9d/2b/579d2be99a26a209b6e870e698c7bac3.jpg  ",
  },
  {
    id: 23,
    name: "Women's Fashionable Elegant ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/96/e0/7b/96e07be330dc35155980d26fedeb11b2.jpg ",
  },
  {
    id: 24,
    name: "Summer Princess-Style ",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/3e/21/ab/3e21ab89d0b39de50b1250f7ea2217f2.jpg ",
  },
  {
    id: 25,
    name: " Solid Color Puff Sleeve Women's Dress",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/6d/91/87/6d91871d69396f09c6bb7c729ff82c07.jpg ",
  },
  {
    id: 26,
    name: " Women's Square Neck",
    price: "US $14.07",
    img: " https://i.pinimg.com/1200x/52/bb/f6/52bbf6ea6aa027a6135b9938f22ded01.jpg ",
  },
  {
    id: 27,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/cf/fe/8f/cffe8f243b04579cb139cfd135ae2a0f.jpg ",
  },
  {
    id: 28,
    name: " ",
    price: "US $14.07",
    img: "  https://i.pinimg.com/736x/0b/62/fe/0b62fe7708374ee42d84891a99b61547.jpg",
  },
  {
    id: 29,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/08/3b/b8/083bb849d615288c98c1814eccfe94e3.jpg ",
  },
  {
    id: 30,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/93/c3/9c/93c39c79c80e059a98d11d395e8f7f95.jpg ",
  },
  {
    id: 31,
    name: " ",
    price: "US $14.07",
    img: " https://i.pinimg.com/736x/42/a8/95/42a89580826145b8ee1eed758e5cfb7d.jpg ",
  },
  {
    id: 32,
    name: " ",
    price: "US $14.07",
    img: "https://i.pinimg.com/736x/ab/d5/72/abd5728e0bdb7c7029052a15ea8da730.jpg  ",
  },
];

export default function dress() {
  return (
    <div className="bg-gray-200 min-h-screen pt-10 py-10 mt-[-50px]">

      {/* Category Filter */}
     <div className="flex justify-center gap-6 mb-10 text-sm">
  <Link to="/" className="hover:text-red-500">
    All Item
  </Link>
  <Link to="/" className="bg-black text-white px-4 py-1 rounded-full">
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
    <div className="mt-20 mb-20">
      <h1 className="text-center font-bold text-3xl">All Menu of Dress 👗</h1>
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
              className="w-full h-80 object-cover"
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