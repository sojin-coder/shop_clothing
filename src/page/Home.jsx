import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useEffect } from "react";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation"; // Add this import for navigation styles
import { Autoplay, Navigation } from "swiper/modules"; // Add Navigation here
import Mybg from "../assets/image/bg-clothing.jpg";
import proimage from "../assets/image/jeaminDecentdignified.jpg";
import proimage2 from "../assets/image/jeno_lifestyle.jpg";
// ===================bg=================

// ==========================partner===========================================
const partners = [
  "https://i.pinimg.com/736x/32/34/96/3234960c375c729ef9f1a450ca3817ef.jpg",
  "https://i.pinimg.com/736x/07/c7/30/07c73014d57d9284ef29b7bba8ee83c0.jpg",
  "https://i.pinimg.com/736x/71/91/45/719145e85219a8de1c6b21b01edf220d.jpg",
  "https://i.pinimg.com/736x/db/a7/56/dba756e93dac7db17594e6c3b27d5c3e.jpg",
  "https://i.pinimg.com/736x/28/4e/35/284e356d2fe9f963cbab4657ec70c0a6.jpg",
  "https://i.pinimg.com/736x/a3/62/f1/a362f181e51d98e6f7a3d1e99e8dbce0.jpg",
  "https://i.pinimg.com/736x/d0/f6/c6/d0f6c6a4b1d49b2a7b91156b82eb5efe.jpg",
  "https://i.pinimg.com/736x/c4/2f/76/c42f7624334b500d5c3abd5aa10ed235.jpg",
  "https://i.pinimg.com/736x/f0/a7/56/f0a756d38857bfde016cb88e52f6f85f.jpg",
];
// ====================== category in shop==================================
const categories = [
  {
    id: 1,
    title: "Woman",
    slug: "woman",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    title: "Man",
    slug: "man",
    image:
      "https://images.unsplash.com/photo-1491336477066-31156b5e4f35?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    title: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
  },
];
// ========================Product bast seller================================
const products = [
  {
    id: 1,
    name: "Men Short Sleeve",
    price: "14.07",
    image:
      "https://i.pinimg.com/1200x/7d/46/18/7d461808f381dca36dc271ca2494c9cd.jpg",
  },
  {
    id: 2,
    name: "Men Geo Print Shirt ",
    price: "10.99",
    image:
      "https://i.pinimg.com/1200x/30/e3/ad/30e3ad07511ecc3700eabb5ada982269.jpg ",
  },
  {
    id: 3,
    name: "Mens Letter Printed ",
    price: "15.80",
    image:
      " https://i.pinimg.com/1200x/36/59/f6/3659f64f3943487beaeb0ba3881f9b2d.jpg",
  },
  {
    id: 4,
    name: " Outfit Summer",
    price: "10.00",
    image:
      " https://i.pinimg.com/1200x/16/79/86/16798616d5f630662601420996fe8581.jpg",
  },
  {
    id: 5,
    name: "Regular Outfit ",
    price: "15.88",
    image:
      " https://i.pinimg.com/736x/30/ee/b2/30eeb20aa48ae931fcbe82edd9273a73.jpg",
  },
  {
    id: 6,
    name: " Regular T-shirt",
    price: "4.55",
    image:
      " https://i.pinimg.com/1200x/e9/3e/c7/e93ec710deaa1065d06e1fa045c25f9a.jpg",
  },
  {
    id: 7,
    name: "Pima cotton t-shirt ",
    price: "5.90",
    image:
      " https://i.pinimg.com/1200x/c7/fe/4d/c7fe4d7bee168488be4eae21adf5c3c0.jpg",
  },
  {
    id: 8,
    name: "Womens Short Sleeve Tops ",
    price: "3.99",
    image:
      " https://i.pinimg.com/1200x/f5/13/f2/f513f2d54e549e3fd992662699656348.jpg",
  },
  {
    id: 9,
    name: " Chic Brown Monochrome",
    price: "25.99",
    image:
      "https://i.pinimg.com/736x/22/6e/2a/226e2a3c262db262eef6e2373a61100c.jpg ",
  },
  {
    id: 10,
    name: "Lifestyle ",
    price: "55.00",
    image:
      " https://i.pinimg.com/736x/a6/dd/73/a6dd73b03363fd616daf99660aeace4b.jpg",
  },
];
// ==========================Produxt new===========================================
const productsNew = [
  {
    id: 1,
    name: "Flowy Slit Skirt ",
    price: "25.20",
    image:
      "https://i.pinimg.com/1200x/49/d9/36/49d936da425e0bd29033190bf2e99e91.jpg",
  },
  {
    id: 2,
    name: "highschool aesthetic",
    price: "12.50",
    image:
      " https://i.pinimg.com/736x/f9/8c/5f/f98c5fb94b53511c62ee5fd6da501448.jpg",
  },
  {
    id: 3,
    name: "Snag these must-haves",
    price: "35.00",
    image:
      " https://i.pinimg.com/1200x/97/0d/55/970d555844eda1b7ce397a24103cb855.jpg",
  },
  {
    id: 4,
    name: "Halter Cold-Shoulder Tiered Mini Dress ",
    price: "40.00",
    image:
      " https://i.pinimg.com/1200x/fe/3d/df/fe3ddf414b71c1d2e0a407085d075054.jpg",
  },
  {
    id: 5,
    name: " womens pullover sweater fashionable",
    price: "26.67",
    image:
      "https://i.pinimg.com/736x/e7/f9/a5/e7f9a5539f22a32efd73102f04ebedb9.jpg ",
  },
  {
    id: 6,
    name: " Soft Blue & Plaid Street Style",
    price: "37.00",
    image:
      " https://i.pinimg.com/736x/24/36/28/24362886191d4ab8a193aff60ca9edd9.jpg",
  },
  {
    id: 7,
    name: " blue and black outfit",
    price: "18.90",
    image:
      "https://i.pinimg.com/736x/08/e4/43/08e443d788f49813aa6452da76d73cf6.jpg",
  },
  {
    id: 8,
    name: "summer clthing ",
    price: "34.90",
    image:
      " https://i.pinimg.com/736x/52/82/b8/5282b89795d95d3f2c7d206d507b1bd3.jpg",
  },
  {
    id: 9,
    name: " Summer outfits",
    price: "13.00",
    image:
      " https://i.pinimg.com/736x/d4/4e/f3/d44ef3cdd0d52ab8e1facca635c5a843.jpg",
  },
  {
    id: 10,
    name: " Men's Casual Solid Color",
    price: "15.88",
    image:
      " https://i.pinimg.com/1200x/e6/97/5e/e6975ef7c38ea89714b36543dc82a15d.jpg",
  },
  {
    id: 11,
    name: " Meraki Lane",
    price: "6.89",
    image:
      "https://i.pinimg.com/736x/38/ac/00/38ac003aac0c0b4948c040820e6be67a.jpg ",
  },
  {
    id: 12,
    name: "Men Buckled Flap Pocket",
    price: "4.50",
    image:
      " https://i.pinimg.com/1200x/f3/3e/75/f33e75e485ba09fa7ccdd58894c43831.jpg",
  },
  {
    id: 13,
    name: " Men Solid Drop Shoulder Oversized Tee",
    price: "19.90",
    image:
      "https://i.pinimg.com/1200x/b5/f1/ce/b5f1ce72d18d01717585a262d3bfeb03.jpg ",
  },
  {
    id: 14,
    name: "  Minimalist Fashion for Men",
    price: "2.99",
    image:
      " https://i.pinimg.com/736x/6b/95/93/6b9593a1d3a70683468e5ba5b23ce07f.jpg",
  },
  {
    id: 15,
    name: "Men Summer Casual Short Sleeve T-Shirt ",
    price: "13.55",
    image:
      " https://i.pinimg.com/1200x/13/63/3e/13633e2d5f8a9e12bb6a4409e564d12e.jpg",
  },
  {
    id: 16,
    name: " Men T-Shirts Fit Crew Neck Short Sleeve Graphic Tee",
    price: "40.10",
    image:
      " https://i.pinimg.com/1200x/a7/e2/c7/a7e2c704526760852e0fc7d36150c5b0.jpg",
  },
  {
    id: 17,
    name: " Men Slogan & Scenery Print Tee",
    price: "5.90",
    image:
      "https://i.pinimg.com/1200x/af/be/5a/afbe5a92ee8e96778be112986b7f9beb.jpg ",
  },
  {
    id: 18,
    name: "hollister shirt ",
    price: "10.80",
    image:
      " https://i.pinimg.com/736x/4c/68/55/4c68555002a9f7b4b0692bd3d07f04b8.jpg",
  },
  {
    id: 19,
    name: " Tween Girl Elegant Solid Color Ruffle Ruffle Flare Sleeve Camisole Dress",
    price: "45.60",
    image:
      " https://i.pinimg.com/1200x/a7/7d/03/a77d039a3a05768b47ed408b4be325bc.jpg",
  },
  {
    id: 20,
    name: "Senior photo dress ",
    price: "55.99",
    image:
      " https://i.pinimg.com/736x/79/dc/71/79dc718b05dc14ac7ecdf7a55102e06b.jpg",
  },
];
// ============================LifeStyle====================================================
const LifeStyle = [
  {
    id: 1,
    name: "",
    price: "25.90",
    image:
      "https://i.pinimg.com/736x/b1/fd/f7/b1fdf7209c87c99810f6139b655becae.jpg",
  },
  {
    id: 2,
    name: "",
    price: "40.90",
    image:
      " https://i.pinimg.com/736x/91/61/08/916108ba1d3f1ed880ea126369a078e7.jpg",
  },
  {
    id: 3,
    name: "",
    price: "37.00",
    image:
      " https://i.pinimg.com/1200x/49/26/06/492606c1f030112d631618ad03edd825.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "45.60",
    image:
      " https://i.pinimg.com/736x/68/be/05/68be053956e4df661b1f82c3e180a432.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "55.90",
    image:
      "https://i.pinimg.com/736x/b7/65/6c/b7656ceb58b52c4ec4bd89ebca79affb.jpg ",
  },
  {
    id: 6,
    name: " ",
    price: "39.00",
    image:
      " https://i.pinimg.com/736x/49/8b/ab/498babfaea914f503bc6f134c2ce81b3.jpg",
  },
  {
    id: 7,
    name: " ",
    price: "29.00",
    image:
      "https://i.pinimg.com/736x/31/51/c6/3151c6d572c671f0456d48664f52888f.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "20.00",
    image:
      "https://i.pinimg.com/1200x/85/f4/75/85f475b298e21da2a38e520d997c8236.jpg ",
  },
  {
    id: 9,
    name: " ",
    price: "78.00",
    image:
      " https://i.pinimg.com/736x/14/32/9e/14329eb84821921ff3de49606e94bb3c.jpg",
  },
  {
    id: 10,
    name: " ",
    price: "90.00",
    image:
      "https://i.pinimg.com/736x/c7/08/90/c7089005aaf67cccb6bfa0b98d7c62e5.jpg ",
  },
  {
    id: 11,
    name: " ",
    price: "36.78",
    image:
      " https://i.pinimg.com/736x/18/4e/c8/184ec85611347588111786a02bb71425.jpg",
  },
  {
    id: 12,
    name: "",
    price: "23.00",
    image:
      " https://i.pinimg.com/736x/c9/f5/f2/c9f5f2ddd3e9dbcd32a85ea8a5c3bb4e.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "15.00",
    image:
      " https://i.pinimg.com/736x/5f/a4/4e/5fa44e79e58813a1bc41fc6b4e8e0a5b.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "50.90",
    image:
      "https://i.pinimg.com/736x/09/3c/e2/093ce2117131fc2d9e8266d36c8a1434.jpg ",
  },
  {
    id: 15,
    name: " ",
    price: "20.90",
    image:
      "https://i.pinimg.com/736x/66/61/56/666156990c63120bfdd6d9b4fd094650.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "99.00",
    image:
      " https://i.pinimg.com/736x/a9/70/3c/a9703c7138961b1601005b6682a85779.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "45.90",
    image:
      "https://i.pinimg.com/736x/52/17/5a/52175aa8fc254da08857bc83cca07dcc.jpg ",
  },
  {
    id: 18,
    name: " ",
    price: "47.80",
    image:
      " https://i.pinimg.com/736x/cd/5d/e6/cd5de61d235c347776aeb3733596c92b.jpg",
  },
  {
    id: 19,
    name: " ",
    price: "55.00",
    image:
      "https://i.pinimg.com/736x/c4/a4/93/c4a4930312c980ecf418e97bd18d7ff9.jpg ",
  },
  {
    id: 20,
    name: " ",
    price: "55.00",
    image:
      " https://i.pinimg.com/736x/7c/fa/43/7cfa432c2e9eeebc2b5a3f4b7e6e502b.jpg",
  },
  {
    id: 21,
    name: " ",
    price: "60.90",
    image:
      "https://i.pinimg.com/736x/22/20/1e/22201e4295de316e69e783b45df2c593.jpg ",
  },
  {
    id: 22,
    name: " ",
    price: "89.00",
    image:
      "https://i.pinimg.com/1200x/44/8f/66/448f667fc1f48d91c01b5d16a5e14df6.jpg ",
  },
  {
    id: 23,
    name: " ",
    price: "78.90",
    image:
      " https://i.pinimg.com/1200x/e1/9f/12/e19f1212f7fc76f743cd2f1c8d4fffb7.jpg",
  },
  {
    id: 24,
    name: " ",
    price: "56.80",
    image:
      " https://i.pinimg.com/1200x/43/cd/04/43cd041ac1d69301ecd7b35278120b44.jpg",
  },
];
// ================================Decent dignified====================================
const SportLife = [
  {
    id: 1,
    name: "Powder Blue Prestige",
    price: "40.60",
    image:
      "https://i.pinimg.com/736x/2e/7e/5f/2e7e5f57467f93b62a6d5105201098f7.jpg",
  },
  {
    id: 2,
    name: "",
    price: "50.90",
    image:
      " https://i.pinimg.com/736x/5f/b9/a5/5fb9a5eca1851784f5d195b96359bf53.jpg",
  },
  {
    id: 3,
    name: "",
    price: "46.89",
    image:
      " https://i.pinimg.com/1200x/19/f7/67/19f7679abf8b3a99e9dafc43b01ddcf5.jpg",
  },
  {
    id: 4,
    name: " ",
    price: "35.60",
    image:
      " https://i.pinimg.com/736x/bb/d9/34/bbd934d3463ffd2acf2a3237006b8bd6.jpg",
  },
  {
    id: 5,
    name: " ",
    price: "39.99",
    image:
      "https://i.pinimg.com/736x/c8/1a/37/c81a37139b3e4fef665e16c81fd6c9a2.jpg ",
  },
  {
    id: 6,
    name: " ",
    price: "56.79",
    image:
      " https://i.pinimg.com/1200x/7a/69/cb/7a69cbbab5a85e152f3467ab4b723c34.jpg",
  },
  {
    id: 7,
    name: " ",
    price: "80.90",
    image:
      "https://i.pinimg.com/1200x/18/e7/e0/18e7e0a1d0d87c7dcd340ceec4b755f5.jpg",
  },
  {
    id: 8,
    name: " ",
    price: "89.00",
    image:
      " https://i.pinimg.com/736x/93/c9/bb/93c9bb0c4fa4feff8503016518abd537.jpg",
  },
  {
    id: 9,
    name: " ",
    price: "78.89",
    image:
      " https://i.pinimg.com/1200x/89/af/a4/89afa45ae8ff796ae3d8b991f8fb096d.jpg",
  },
  {
    id: 10,
    name: " ",
    price: "99.00",
    image:
      " https://i.pinimg.com/736x/41/d0/9f/41d09f0f447a974081e300f324ccc486.jpg",
  },
  {
    id: 11,
    name: " ",
    price: "89.00",
    image:
      " https://i.pinimg.com/736x/67/09/dc/6709dcd88a746c76cf18a2a98a326e07.jpg",
  },
  {
    id: 12,
    name: "",
    price: "76.00",
    image:
      " https://i.pinimg.com/736x/74/49/b8/7449b8cc1774150de0b799ab682b9a94.jpg",
  },
  {
    id: 13,
    name: " ",
    price: "88.99",
    image:
      " https://i.pinimg.com/736x/ac/51/e8/ac51e8c16d09efb870a920dad1f7d0f3.jpg",
  },
  {
    id: 14,
    name: " ",
    price: "56.00",
    image:
      " https://i.pinimg.com/736x/92/6a/f2/926af2838726653c2e8391b4bd14d0f4.jpg",
  },
  {
    id: 15,
    name: " ",
    price: "69.00",
    image:
      "https://i.pinimg.com/736x/06/a8/20/06a820280289ec52af2bebe6c0f1a68b.jpg ",
  },
  {
    id: 16,
    name: " ",
    price: "49.50",
    image:
      " https://i.pinimg.com/1200x/52/82/8a/52828ae883bd7b7a763a41568365fb4a.jpg",
  },
  {
    id: 17,
    name: " ",
    price: "59.00",
    image:
      " https://i.pinimg.com/736x/4b/a9/86/4ba9868d1d96f182620c94206a2d85bf.jpg",
  },
  {
    id: 18,
    name: " ",
    price: "57.00",
    image:
      " https://i.pinimg.com/736x/67/84/44/67844443024928044b81ce93390caf97.jpg",
  },
  {
    id: 19,
    name: " ",
    price: "85.00",
    image:
      " https://i.pinimg.com/1200x/9f/83/23/9f8323cc63203bfb6b1404c7803eda37.jpg",
  },
  {
    id: 20,
    name: " ",
    price: "79.00",
    image:
      "https://i.pinimg.com/736x/5d/64/4f/5d644f1e61de6b97120311bb20d978e4.jpg ",
  },
];

const Home = () => {
  // like
  const [liked, setLiked] = useState([]);

  const handleLike = (id) => {
    if (liked.includes(id)) {
      setLiked(liked.filter((item) => item !== id));
    } else {
      setLiked([...liked, id]);
    }
  };

  const images = [
    "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg",
    Mybg,
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const slide = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slide);
  }, []);
  return (
    <div>
      {/* -----------------------------Hero Section -------------------------------*/}

      <div
        className="relative w-full h-[600px] bg-cover bg-center mt-[-40px]"
        style={{
          backgroundImage: `url(${images[index]})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Shop Clothing
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-6">
            Discover the latest fashion trends with perfect quality and
            affordable prices
          </p>

          <button className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </div>

      {/* -------------------------------Partner Section------------------------------ */}
      <div className="py-20 bg-[#2B2B2B]">
        <div className="container mx-auto px-4">
          <h1 className="text-white font-bold text-center text-4xl md:text-5xl mb-16 tracking-tight">
            Our Partner
          </h1>

          <Swiper
            slidesPerView={2}
            spaceBetween={30}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
            }}
            modules={[Autoplay]}
          >
            {partners.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center items-center">
                  <img
                    src={logo}
                    alt="partner"
                    className="h-50 w-50 object-contain grayscale hover:grayscale-0 transition duration-300"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/*--------------------------------- Category Section--------------------------------- */}
      <div className="bg-[#D1D1D1] min-h-screen py-16 px-4 flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl w-full">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group relative h-[450px] overflow-hidden cursor-pointer block"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

              <div className="absolute bottom-12 left-8">
                <h3 className="text-white text-3xl font-bold tracking-wide uppercase">
                  {category.title}
                </h3>

                <p className="text-white/80 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 underline underline-offset-4">
                  Shop Now
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ------------------------------------Spring winter 2026 ----------------------------*/}
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl w-full">
          <div className="">
            <img
              src="https://i.pinimg.com/736x/50/9a/d4/509ad4e1b2427a5cd460efadcee03733.jpg"
              alt=""
              className="w-full h-[500px]"
            />
          </div>
          <div className="mt-[50px]">
            <h2 className="text-4xl font-bold">Spring winter 2026</h2>
            <p className="p-2 mb-10 mt-10 text-lg">
              The Spring Winter 2020 collection is based on a road trip through
              California. Drawing on the influences of surfer culture and the
              vibrant colours of the streets, the collection nods to a 50s
              aesthetic with clean tailored lines and more fitted silhouettes.
            </p>
            <Link to="/all_item">
              <button className="border-2 border-black p-3 text-black transition-colors duration-300 hover:bg-black hover:text-white">
                View Collection
              </button>{" "}
            </Link>
          </div>
        </div>
      </div>

      {/*------- Best Seller Section -------------*/}
      <div className="py-16 px-4 max-w-7xl mx-auto bg-white">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
          Best Seller items 🔥
        </h2>

        <div className="relative">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="product-swiper"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* ❤️ Like Button */}
                <button
                  onClick={() => handleLike(product.id)}
                  className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm 
                  ${
                    liked.includes(product.id)
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                >
                  <Heart size={20} />
                </button>
              </div>

              <div className="mt-4 text-center">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-red-600 font-bold mt-1">
                  US ${product.price}
                </p>
              </div>

              <div className="mt-4 flex gap-2 justify-center">
                <Link to="/ProductDetail">
                  <button className="bg-gray-300 text-black px-6 py-2 text-sm hover:bg-gray-400 transition-colors">
                    View
                  </button>
                </Link>
                <button className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

        <style jsx global>{`
          .swiper-button-next, .swiper-button-prev {
            background-color: black;
            width: 50px !important;
            height: 50px !important;
            border-radius: 50%;
            color: white !important;
          }
          .swiper-button-next:after, .swiper-button-prev:after {
            font-size: 15px !important;
            font-weight: bold;
          }
            .swiper-button-prev, .swiper-button-next {
    svg {
        width: 50%;
        height: 50%;
        object-fit: contain;
        transform-origin: center;
        fill: currentColor;
        pointer-events: none;
    }
        `}</style>
      </div>
      {/*  ---------------------New prouct-------------------*/}
      <div className="py-16 px-4 max-w-7xl mx-auto bg-white">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
          New Colletion items 🔥
        </h2>

        <div className="relative">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="product-swiper"
      >
        {productsNew.map((productsNew) => (
          <SwiperSlide key={productsNew.id}>
            <div className="flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={productsNew.image}
                  alt={productsNew.name}
                  className="w-full h-full object-cover"
                />

                {/* ❤️ Like Button */}
                <button
                  onClick={() => handleLike(productsNew.id)}
                  className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm 
                  ${
                    liked.includes(productsNew.id)
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                >
                  <Heart size={20} />
                </button>
              </div>

              <div className="mt-4 text-center">
                <h3 className="font-bold text-lg">{productsNew.name}</h3>
                <p className="text-red-600 font-bold mt-1">
                  US ${productsNew.price}
                </p>
              </div>

              <div className="mt-4 flex gap-2 justify-center">
                <Link to="/ProductDetail">
                  <button className="bg-gray-300 text-black px-6 py-2 text-sm hover:bg-gray-400 transition-colors">
                    View
                  </button>
                </Link>
                <button className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

        <style jsx global>{`
          .swiper-button-next, .swiper-button-prev {
            background-color: black;
            width: 50px !important;
            height: 50px !important;
            border-radius: 50%;
            color: white !important;
          }
          .swiper-button-next:after, .swiper-button-prev:after {
            font-size: 15px !important;
            font-weight: bold;
          }
            .swiper-button-prev, .swiper-button-next {
    svg {
        width: 50%;
        height: 50%;
        object-fit: contain;
        transform-origin: center;
        fill: currentColor;
        pointer-events: none;
    }
        `}</style>
      </div>
      {/* ------------product ------------ */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-center  max-w-7xl mx-auto mt-10 mb-5">
        <div className="flex justify-center">
          <img
            src={proimage}
            className="w-[600px] h-[800px] object-cover"
            alt=""
          />
        </div>

        <div className="flex justify-center">
          <img
            src={proimage2}
            className="w-[600px] h-[800px] object-cover"
            alt=""
          />
        </div>
      </div>
      {/* ------LifeStyle----- */}
      <div className="py-16 px-4 max-w-7xl mx-auto bg-white">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
          LifeStyles
        </h2>

         <div className="relative">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="product-swiper"
      >
        {LifeStyle .map((LifeStyle ) => (
          <SwiperSlide key={LifeStyle .id}>
            <div className="flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={LifeStyle .image}
                  alt={LifeStyle .name}
                  className="w-full h-full object-cover"
                />

                {/* ❤️ Like Button */}
                <button
                  onClick={() => handleLike(LifeStyle .id)}
                  className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm 
                  ${
                    liked.includes(LifeStyle .id)
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                >
                  <Heart size={20} />
                </button>
              </div>

              <div className="mt-4 text-center">
                <h3 className="font-bold text-lg">{LifeStyle .name}</h3>
                <p className="text-red-600 font-bold mt-1">
                  US ${LifeStyle .price}
                </p>
              </div>

              <div className="mt-4 flex gap-2 justify-center">
                <Link to="/ProductDetail">
                  <button className="bg-gray-300 text-black px-6 py-2 text-sm hover:bg-gray-400 transition-colors">
                    View
                  </button>
                </Link>
                <button className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

        <style jsx global>{`
          .swiper-button-next, .swiper-button-prev {
            background-color: black;
            width: 50px !important;
            height: 50px !important;
            border-radius: 50%;
            color: white !important;
          }
          .swiper-button-next:after, .swiper-button-prev:after {
            font-size: 15px !important;
            font-weight: bold;
          }
            .swiper-button-prev, .swiper-button-next {
    svg {
        width: 50%;
        height: 50%;
        object-fit: contain;
        transform-origin: center;
        fill: currentColor;
        pointer-events: none;
    }
        `}</style>
      </div>

      {/* ------  Decent dignified------ */}
      <div className="py-16 px-4 max-w-7xl mx-auto bg-white mb-10">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
          Decent dignified
        </h2>

         <div className="relative">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="product-swiper"
      >
        {SportLife.map((SportLife) => (
          <SwiperSlide key={SportLife.id}>
            <div className="flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={SportLife.image}
                  alt={SportLife.name}
                  className="w-full h-full object-cover"
                />

                {/* ❤️ Like Button */}
                <button
                  onClick={() => handleLike(SportLife.id)}
                  className={`absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm 
                  ${
                    liked.includes(SportLife.id)
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                >
                  <Heart size={20} />
                </button>
              </div>

              <div className="mt-4 text-center">
                <h3 className="font-bold text-lg">{SportLife.name}</h3>
                <p className="text-red-600 font-bold mt-1">
                  US ${SportLife.price}
                </p>
              </div>

              <div className="mt-4 flex gap-2 justify-center">
                <Link to="/ProductDetail">
                  <button className="bg-gray-300 text-black px-6 py-2 text-sm hover:bg-gray-400 transition-colors">
                    View
                  </button>
                </Link>
                <button className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

        <style jsx global>{`
          .swiper-button-next, .swiper-button-prev {
            background-color: black;
            width: 50px !important;
            height: 50px !important;
            border-radius: 50%;
            color: white !important;
          }
          .swiper-button-next:after, .swiper-button-prev:after {
            font-size: 15px !important;
            font-weight: bold;
          }
            .swiper-button-prev, .swiper-button-next {
    svg {
        width: 50%;
        height: 50%;
        object-fit: contain;
        transform-origin: center;
        fill: currentColor;
        pointer-events: none;
    }
        `}</style>
      </div>
      {/*  */}
    </div>
  );
};

export default Home;
