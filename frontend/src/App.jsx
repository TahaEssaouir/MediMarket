
import React from 'react';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home.jsx";
import Products from "./pages/product/Products.jsx";
import About from "./pages/About.jsx";
import Cart from "./pages/Cart.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import ProductDetails from "./pages/product/ProductDetails.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import {ToastContainer} from "react-toastify";
import MonCompte from "./pages/MonCompte.jsx";
import AjouterProduit from "./pages/product/AjouterProduit.jsx";
import AccountDetails from "./pages/AccountDetails.jsx";
import ProductDetailsName from "./pages/product/ProductDetailsName.jsx";
import Checkout from "./pages/Checkout.jsx"; {/**/}
import { CartProvider } from "./context/CartContext.jsx";
import CategorieProduits from "./pages/product/CategorieProduits.jsx";
import BlogPost from "./context/BlogPost.jsx";
import Blog from "./context/Blog.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import ResetPassword from "./pages/auth/ResetPassword.jsx";
import Contact from "./pages/Contact.jsx";

const App = () => {
    return (
        <CartProvider>
            <BrowserRouter>
                <NavBar/>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/products" element={<Products/>}/>
                    <Route path="/products/:id" element={<ProductDetails />} />
                    <Route path="/about" element={<About/>}/>
                    <Route path="/contact" element={<Contact/>}/>
                    <Route path="/cart" element={<Cart/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register />} />
                    <Route path="/mon-compte" element={<MonCompte />} />
                    <Route path="/ajouter-produit" element={<AjouterProduit />} />
                    <Route path="/mon-compte/details" element={<AccountDetails />} />
                    <Route path="/produit/:slug" element={<ProductDetailsName />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/categorie/:nomCategorie" element={<CategorieProduits />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    {/*  <Route path="/update-produit/:id" element={<UpdateProduit />} /> */}

                </Routes>

                <Footer/>
                <ToastContainer/>
            </BrowserRouter>
        </CartProvider>
    );
};
export default App;
