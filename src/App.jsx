import "./App.css";
import Header from "./website";
import Footer from "./footer";

import Home from "./component/home";
import Aboutus from "./component/aboutus";
import Contact from "./component/contact";
import Counter from "./counter";
import Profile from "./component/profile";
import Settings from "./component/Settings";
import Cart from "./component/Cart";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./component/productDetails";
import Products from "./component/products";

function App() {
  return (
    <>
      <Header />
      <ProductDetails />
      <div style={{ marginTop: "80px", padding: "20px" }}>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
