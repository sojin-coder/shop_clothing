import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../page/Home';
import About from '../page/About';
import Services from '../page/Services';
import Contact from '../page/Contact';
import Detail from '../page/Detail';
import Loading from '../page/Loading';
import Woman from '../page/woman';
import Man from '../page/man';
import Accessories from '../page/accessories';
import Dress from '../menu_woman/dress';
import Pantsuit from '../menu_woman/pantsuit';
import T_shirt from '../menu_woman/t_shirt';
import Jeans from '../menu_woman/jeans';
import Sleepwear from '../menu_woman/sleepwear';
import SkirtSuit from '../menu_woman/skirtSuit';
import Allitem from '../menu_man/all_item';
import LifeStyle from '../menu_man/lifestyle';
import Decent_dignified from '../menu_man/decent_dignified';
import T_shirts from '../menu_man/t_shirt';
import Polo_Shirts from '../menu_man/polo_shirt';
import Jean from '../menu_man/jeans';
import Shoes from '../menu_man/shoes';
import Login from '../page/Login';
import Register from '../page/register';
import Accman from '../menu_access/accman';
import Accwoman from '../menu_access/accwoman';
import Allacc from '../menu_access/allacc';
import ProductDetail from '../page/ProductDetail';






function AppRoute() {
  return (
    <>
      <Routes>

        <Route path="loading" element={<Loading />} />

        <Route path="/" element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route path="about" element={
            <div className="mt-10">
              <About />
            </div>
          } />

          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />

          <Route path="detail/:id" element={<Detail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* ✅ Category Pages */}
          <Route path="category/man" element={<Man />} />
           <Route path="/all_item" element={<Allitem />} />
           <Route path="/ls" element={<LifeStyle/>} />
           <Route path="/dedi" element={<Decent_dignified  />} />
           <Route path="/t-sh" element={<T_shirts />} />
           <Route path="/polosh" element={<Polo_Shirts/>} />
           <Route path="/jean" element={<Jean />} />
           <Route path="/Shoes" element={< Shoes />} />
          <Route path="category/woman" element={<Woman />} />
          <Route path="/dress" element={<Dress />} />
          <Route path="/pantsuit" element={<Pantsuit />} />
          <Route path="/skirtsuit" element={<SkirtSuit />} />
          <Route path="/sleepwear" element={<Sleepwear />} />
          <Route path="/jeans" element={<Jeans />} />
          <Route path="/tshirt" element={<T_shirt />} />

          <Route path="category/accessories" element={<Accessories />} />
          <Route path="/accman" element={<Accman />} />
          <Route path="/accwoman" element={<Accwoman />} />
          <Route path="/allacc" element={<Allacc />} />
          <Route path="/ProductDetail" element={<ProductDetail />} />
          


        </Route>

      </Routes>
    </>
  );
}

export default AppRoute;