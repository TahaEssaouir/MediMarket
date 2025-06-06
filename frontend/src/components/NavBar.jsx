
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { IoCartOutline } from 'react-icons/io5';
import {FaWhatsapp, FaUser, FaBars, FaShoppingCart} from 'react-icons/fa';
import { BiBell } from 'react-icons/bi';
import { MdKeyboardArrowDown } from 'react-icons/md';
import axios from "axios";
import { FaRegEye } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa';





const NavBar = () => {
    const [showCategories, setShowCategories] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showCartPreview, setShowCartPreview] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [cartItems, setCartItems] = useState([]);
    const [subtotal, setSubtotal] = useState(0);

    const toggleCategories = () => {
        setShowCategories(!showCategories);
    };

    const fetchCartPreview = async () => {
        const token = localStorage.getItem("token");
        const cartId = 1; // À adapter selon l'utilisateur connecté

        if (!token || !cartId) return;

        try {
            const res = await axios.get(`http://localhost:9097/carts/${cartId}/my-cart`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log("Panier récupéré :", res.data.data);

            const lignePaniers = res.data.data.lignePaniers || [];
            setCartItems(lignePaniers);

            const total = lignePaniers.reduce((acc, item) => acc + item.produitDTO.prix * item.quantity, 0);
            setSubtotal(total);
            setCartCount(lignePaniers.length);
        } catch (error) {
            console.error("Erreur chargement panier :", error);
        }
    };

    {/**/}

    const categories = [
        "Autre",
        "Consommable Dentaire",
        "Consommables Médicaux",
        "Orthopédie Et Diabète",
    ];

    const [userRole, setUserRole] = useState("");

    useEffect(() => {
        const role = localStorage.getItem("role");
        setUserRole(role);
    }, []);



    const [isFournisseur, setIsFournisseur] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                if (payload.role === "FOURNISSEUR") {
                    setIsFournisseur(true);
                }
            } catch (e) {
                console.error("Erreur décodage token", e);
            }
        }
    }, []);


    return (
        <div>
            <div className="bg-gradient-to-r from-lime-400 to-green-500 text-white text-sm py-1 px-4 flex items-center justify-center">
                <span>Bienvenue sur MediMarket , MarketPlace Médicale !</span>
            </div>

            <header className="bg-white shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                    <NavLink to="/" className="flex items-center space-x-2">
                        <img src="/logo.png" alt="logo" className="h-10 w-auto" />
                    </NavLink>

                    <div className="flex-grow max-w-2xl w-full">
                        <div className="flex rounded-md overflow-hidden border border-gray-300">
                            <input
                                type="text"
                                placeholder="Search for products"
                                className="flex-grow p-2 text-gray-700 outline-none"
                            />
                            <div className="flex items-center px-3 bg-gray-100 border-l border-gray-300 text-gray-600">
                                <span>ALL</span>
                                <MdKeyboardArrowDown />
                            </div>
                            <button className="bg-teal-500 hover:bg-teal-600 text-white px-4">
                                🔍
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-5 text-gray-700">
                        <div className="flex items-center space-x-2">
                            <FaWhatsapp className="text-teal-500 text-xl"/>
                            <div className="text-xs text-gray-500 leading-tight text-right">
                                <div>CONTACTEZ-NOUS</div>
                                <div className="font-bold text-sm text-black">0633-897654</div>
                            </div>
                        </div>

                        {/* 🛒 Cart with Hover Preview */}
                        <div
                            className="relative"
                            onMouseEnter={() => {
                                fetchCartPreview();
                                setShowCartPreview(true);
                            }}
                            onMouseLeave={() => setShowCartPreview(false)}
                        >
                            <NavLink to="/cart" className="relative hover:text-blue-600">
                                <IoCartOutline className="text-2xl"/>

                                {/* ---------------------------------------------------------- a modifier---------------------------------------------------------- */}
                                <span
                                    className="absolute -top-2 -right-2 text-xs bg-teal-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
                                      {cartCount}
                                    </span>
                                {/* ---------------------------------------------------------- a modifier---------------------------------------------------------- */}
                            </NavLink>

                            {showCartPreview && (
                                <div
                                    className="absolute top-full right-0  mt-0 w-80 bg-white border border-gray-200 rounded-lg  z-50 p-4">
                                    <div
                                        className="absolute -top-2 right-4 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-200 z-40"></div>

                                    {cartItems.length === 0 ? (
                                        <p className="text-sm text-gray-500">Votre panier est vide</p>
                                    ) : (
                                        <>
                                            <ul className="divide-y max-h-64 overflow-y-auto">
                                                {cartItems.map((item) => (
                                                    <li key={item.id}
                                                        className="flex items-center space-x-3 py-2 relative group">
                                                        <img
                                                            src={item.produitDTO.icon}
                                                            alt={item.produitDTO.name}
                                                            className="w-12 h-12 rounded border object-contain"
                                                        />
                                                        <div className="flex-1">
                                                            <p className="text-sm font-semibold truncate">{item.produitDTO.name}</p>
                                                            <p className="text-xs text-gray-500">{item.produitDTO.prix} DH
                                                                × {item.quantity}</p>
                                                        </div>
                                                        <button
                                                            className="text-red-500 text-xl absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition"
                                                            onMouseDown={async () => {
                                                                try {
                                                                    {/**/}   const cartId = localStorage.getItem("panierId"); // 🔑 le bon ID du panier
                                                                    await axios.delete(`http://localhost:9097/panierItems/cart/${cartId}/item/${item.produitDTO.id}/remove`);
                                                                    fetchCartPreview(); // 🔁 recharge les données
                                                                } catch (e) {
                                                                    console.error("Erreur suppression :", e);
                                                                }
                                                            }}
                                                        >
                                                            ✕
                                                        </button>


                                                    </li>
                                                ))}

                                            </ul>

                                            <div className="flex justify-between mt-4 text-sm">
                                                <span className="font-semibold">Subtotal:</span>
                                                <span
                                                    className="text-teal-700 font-bold">{subtotal.toFixed(2)} DH</span>
                                            </div>

                                            <div className="flex justify-between text-sm mt-2">
                                                <span className="text-gray-600">

  </span>
                                            </div>

                                            <div className="flex justify-between text-sm mt-1 font-bold border-t pt-2">
                                                <span>Total :</span>
                                                <span className="text-teal-700">
    {(subtotal >= 500 ? subtotal : subtotal + 35).toFixed(2)} DH
  </span>
                                            </div>


                                            <div className="flex justify-between mt-3 space-x-2">
                                                <NavLink
                                                    to="/cart"
                                                    className="group mt-4 w-1/2 bg-teal-400 hover:bg-green-400 text-white py-4 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300"
                                                >
                                                    View Cart
                                                    <FaRegEye
                                                        className="opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-2 transition duration-300"/>

                                                </NavLink>
                                                <NavLink
                                                    to="/checkout"
                                                    className="group mt-4 w-1/2 bg-teal-400 hover:bg-green-400 text-white py-4 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300">
                                                    Checkout
                                                    <FaCheck
                                                        className="opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-2 transition duration-300"/>

                                                </NavLink>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex space-x-2">
                            <NavLink
                                to="/login"
                                className="px-3 py-2 bg-teal-100 text-sm font-medium  text-teal-600 border border-teal-500 hover:bg-teal-200 rounded transition"
                            >
                                Se connecter
                                {/*   Login*/}
                            </NavLink>
                            <NavLink
                                to="/register"
                                className="px-3 py-2 bg-teal-100 text-sm font-medium text-teal-600 border border-teal-500 hover:bg-teal-200  rounded transition"
                            >
                                {/*    Register*/}
                                S’inscrire
                            </NavLink>
                        </div>


                        {/* User Icon + Dropdown avec flèche */}
                        {/*  <div
                            className="relative"
                            onMouseEnter={() => setShowUserMenu(true)}
                            onMouseLeave={() => setShowUserMenu(false)}
                        >
                            <button>
                                <FaUser className="text-2xl hover:text-blue-600 cursor-pointer" />
                            </button>

                            {showUserMenu && (
                                <div className="absolute top-full right-0 mt-3 w-40 bg-white border border-gray-200 rounded shadow-lg z-50 p-2 relative
      before:content-[''] before:absolute before:-top-2 before:right-4 before:w-4 before:h-4 before:bg-white
      before:rotate-45 before:border-t before:border-l before:border-gray-200 before:z-40">
                                    <NavLink
                                        to="/login"
                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                        onClick={() => setShowUserMenu(false)}
                                    >
                                        Se connecter
                                    </NavLink>
                                    <NavLink
                                        to="/register"
                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                        onClick={() => setShowUserMenu(false)}
                                    >
                                        S’inscrire
                                    </NavLink>
                                </div>
                            )}
                        </div> */}


                        {/*   <div className="relative hover:text-red-500">
                            <BiBell className="text-2xl" />
                            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">!</span>
                        </div> */}
                    </div>
                </div>

                {/* Categories Navigation */}
                <div className="border-t border-gray-200 bg-white">
                    <div className="max-w-7xl mx-auto px-4 flex items-center space-x-6 py-3">
                        <div className="relative">
                            <button onClick={toggleCategories}
                                    className="bg-teal-600 text-white px-4 py-2 rounded flex items-center space-x-2">
                                <FaBars />
                                <span>CATÉGORIES</span>
                                <MdKeyboardArrowDown />
                            </button>
                            {showCategories && (
                                <ul className="absolute left-0 mt-2 bg-white border rounded shadow-md w-60 z-50">
                                    {categories.map((cat, index) => (
                                        <li key={index} className="px-4 py-2 hover:bg-gray-100 border-b">
                                            {cat}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <NavLink to="/" className="text-gray-700 hover:text-teal-600">ACCUEIL</NavLink>
                        <NavLink to="/products" className="text-gray-700 hover:text-teal-600">PRODUITS</NavLink>

                        {userRole === "FOURNISSEUR" && (
                            <NavLink to="/ajouter-produit" className="text-gray-700 hover:text-teal-600">
                                AJOUTER PRODUIT
                            </NavLink>
                        )}


                        <NavLink to="/faq" className="text-gray-700 hover:text-teal-600">FAQ</NavLink>
                        <NavLink to="/contact" className="text-gray-700 hover:text-teal-600">CONTACT</NavLink>

                        <div className="ml-auto flex space-x-6 text-sm text-gray-600 font-medium">
                            <NavLink to="/orders" className="hover:text-teal-600">MES COMMANDES</NavLink>
                            <NavLink to="/mon-compte" className="hover:text-green-600 font-bold">MON COMPTE</NavLink>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
};

export default NavBar;
