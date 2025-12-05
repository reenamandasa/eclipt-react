import './App.css';
import React, { useEffect, useState } from 'react';
import { fetchShopifyData, fetchAllProducts } from './shopify';
import Navbar from './components/Navbar';
import Banner from "./components/banner";
import ImageWithText from "./components/image-with-text";
import About from "./components/about-us";
import LogoList from "./components/logo-list";
import Footer from "./components/footer";
import "./components/banner.css";
import ShopifyData from "./components/ShopifyData";
import ShopifyCollection from "./components/shopifycollection";
import slider1 from "./components/slider-1_eclipt.png";
import slider2 from "./components/slider-2_eclipt.webp";
import image1 from "./components/img-with-text-image.jpg";
function App() {
  const [shopData, setShopData] = useState(null);
  const [productTitles, setProductTitles] = useState([]);

  useEffect(() => {
 
    console.log("Store URL:", process.env.REACT_APP_SHOPIFY_STORE_URL);
    console.log("Storefront Token:", process.env.REACT_APP_SHOPIFY_STOREFRONT_TOKEN);

    fetchShopifyData().then(data => setShopData(data));
    fetchAllProducts().then(titles => setProductTitles(titles));
  }, []);

  return (
    <>
      <Navbar title="Reena App" />
<Banner
  image={slider1}
  title="Summer Collection"
  subtitle="Up to 50% Off"
  url="/"
  buttontext="Shop Now"
  className="banner-one"
/>


 <ShopifyCollection />
      <ShopifyData shopData={shopData} productTitles={productTitles} />
      <Banner 
  image={slider2}
  title="Winter Arrivals"
  subtitle="New Fashion Trends 2025"
   url="/"
  buttontext="Shop Now"
  className="banner-two"
/>
<ImageWithText
  image={image1}
  title="Summer Collection"
  subtitle="Up to 50% Off"
  
/>
<About
  title="About Us"
  subtitle="Welcome to Eclipt! We’re all about celebrating individuality in a world that’s always shifting. Based right here in the USA, we believe that confidence isn't something you find—it's something you build, signal, and live out loud."
/>
<LogoList />
     <Footer />
    </>
  );
}

export default App;

