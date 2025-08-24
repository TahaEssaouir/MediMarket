import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { IoCartOutline } from 'react-icons/io5';
import {FaWhatsapp, FaUser, FaBars, FaShoppingCart, FaReceipt, FaBox, FaShoppingBag} from 'react-icons/fa';
import { BiBell } from 'react-icons/bi';
import { MdKeyboardArrowDown } from 'react-icons/md';
import axios from "axios";
import { FaRegEye } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx"; // Import icône close
//Test

const NavBar = () => {
    const [showCategories, setShowCategories] = useState(false);
    const toggleCategories = () => setShowCategories(!showCategories);

    const [showCartPreview, setShowCartPreview] = useState(false);
    const { cartCount, updateCartCount } = useCart();
    {/* const [cartCount, setCartCount] = useState(0);*/}
    const [cartItems, setCartItems] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    {/*  const toggleCategories = () => {
        setShowCategories(!showCategories);
    }; */}

    //cart
    const fetchCartPreview = async () => {
        const token = localStorage.getItem("token");
        const cartId = localStorage.getItem("panierId");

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

    useEffect(() => {
        updateCartCount();
    }, []);



    {/*Pour chercher un produit par son nom*/}
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);

    const slugify = (name) => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '') // retirer caractères spéciaux
            .replace(/\s+/g, '-')         // remplacer espaces par -
            .replace(/-+/g, '-');         // éviter les tirets doublés
    };

    const navigate = useNavigate();



    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm.trim() !== "") {
                axios.get(`http://localhost:9097/produits/get-by-titre/${searchTerm}`)
                    .then(res => {
                        if (res.data.produitList) {
                            setSearchResults(res.data.produitList);
                            setShowSearchResults(true);
                        } else {
                            setSearchResults([]);
                            setShowSearchResults(false);
                        }
                    })
                    .catch(err => {
                        console.error("Erreur recherche dynamique :", err);
                        setSearchResults([]);
                        setShowSearchResults(false);
                    });
            } else {
                setSearchResults([]);
                setShowSearchResults(false);
            }
        }, 300); // anti-spam de 300ms

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);



    {/**/}
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:9097/categories/all")
            .then(res => {
                const list = res.data.categorieList || [];
                setCategories(list);
            })
            .catch(err => {
                console.error("Erreur chargement catégories :", err);
            });
    }, []);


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
                setIsFournisseur(payload.role === "FOURNISSEUR");
            } catch (e) {
                console.error("Erreur décodage token", e);
            }
        }
    }, []);

    //span cart le num
    useEffect(() => {
        updateCartCount(); // mise à jour au chargement
    }, []);

    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tab = params.get("tab");
        if (tab) {
            setActiveTab(tab);
        }
    }, [location]);

//vérifier la présence du token pour Logout
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token);
    }, []);

    const handleLogout = () => {
        // Suppression des données liées à l'utilisateur du localStorage
        localStorage.removeItem("token");        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("panierId"); // Supprimer aussi le panier actuel

        // Réinitialiser l'état du panier
        setIsAuthenticated(false);
        setCartItems([]); // Vider les articles du panier
        setSubtotal(0); // Réinitialiser le sous-total
        setCartCount(0); // Réinitialiser le compteur du panier

        // Naviguer vers la page de connexion
        navigate("/login");
    };


    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div
                className="bg-gradient-to-r from-teal-500 to-green-500  text-white text-sm py-1 px-4 flex items-center justify-center">
                <span>Bienvenue sur MediTimo , MarketPlace Médicale !</span>
            </div>

            {/*LOGO*/}
            <div className="max-w-7xl mx-auto px-1 py-4 flex flex-wrap items-center justify-between gap-4">
                <NavLink to="/" className="flex items-center space-x-2">
                    <img src="/Logo2.png" alt="logo" className="h-16 w-auto"/>
                </NavLink>


                <div className="flex-grow max-w-2xl w-full relative">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Rechercher un produit..."
                            className="w-full pl-12 pr-10 py-3 border border-gray-300 rounded-lg shadow-md text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-300"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {/* Icône gauche */}
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                          {searchTerm ? (
                              <RxCross2
                                  className="text-xl cursor-pointer hover:text-red-500 transition"
                                  onClick={() => {
                                      setSearchTerm("");
                                      setSearchResults([]);
                                      setShowSearchResults(false);
                                  }}
                              />
                          ) : (
                              "🔍"
                          )}
                        </span>
                    </div>

                    {/* Résultats dynamiques (inchangés) */}
                    {showSearchResults && searchResults.length > 0 && (
                        <div
                            className="absolute w-full bg-white mt-2 rounded-lg shadow-2xl border border-gray-200 z-50 max-h-96 overflow-y-auto animate-fade-in-down">
                            {searchResults.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex items-center justify-between px-4 py-3 hover:bg-teal-50 transition-colors cursor-pointer group border-b"
                                    onClick={() => {
                                        navigate(`/produit/${slugify(product.name)}`);
                                        setSearchTerm("");
                                        setSearchResults([]);
                                        setShowSearchResults(false);
                                    }}
                                >
                                    <div className="flex items-center space-x-4">
                                        <img
                                            src={product.icon}
                                            alt={product.name}
                                            className="w-16 h-16 rounded-md border border-gray-200 shadow-sm object-contain"
                                        />
                                        <div>
                                            <p className="text-sm font-semibold uppercase text-gray-800 group-hover:text-teal-600 transition">
                                                {product.name}
                                            </p>
                                            <div className="flex items-center space-x-2 text-sm">
                                                {product.ancienPrix && (
                                                    <p className="line-through text-gray-400 text-xs">
                                                        {product.ancienPrix} DH
                                                    </p>
                                                )}
                                                <p className="text-teal-600 font-bold">{product.prix} DH</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </div>


                <div className="flex items-center space-x-5 text-gray-700">
                    <div
                        className="flex items-center space-x-3 px-4 py-2 bg-white shadow-md rounded-full hover:shadow-lg transition duration-300">
                        <div className="bg-teal-100 p-2 rounded-full">
                            <FaWhatsapp className="text-teal-600 text-2xl"/>
                        </div>
                        <div className="text-right leading-tight">
                            <div className="text-[0.75rem] text-gray-500 uppercase tracking-wide">Contactez-Nous</div>
                            <div className="text-sm font-semibold text-gray-800">0633897654</div>
                        </div>
                    </div>

                    {isAuthenticated ? (
                        <></>  // Si l'utilisateur est authentifié, ne rien afficher.
                    ) : (
                        <div className="flex space-x-2">
                            {/* Affiche les boutons "Se connecter" et "S’inscrire" si l'utilisateur n'est pas authentifié */}
                            <NavLink
                                to="/login"
                                className="px-3 py-2 bg-teal-100 border border-teal-500 text-teal-600 rounded-full shadow-sm hover:bg-teal-500 hover:text-white transition"
                            >
                                Se connecter
                            </NavLink>
                            <NavLink
                                to="/register"
                                className="px-3 py-2 bg-teal-100 border border-teal-500 text-teal-600 rounded-full shadow-sm hover:bg-teal-500 hover:text-white transition"
                            >
                                S’inscrire
                            </NavLink>
                        </div>
                    )}


                    {/* Logout-  Se connecter et S’inscrire */}

                    {/* {isAuthenticated ? (
                        <button
                            onClick={handleLogout}
                            className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-800 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:from-red-600 hover:to-red-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            Se déconnecter
                        </button>

                    ) : (
                        <div className="flex space-x-2">
                            <NavLink
                                to="/login"
                                className="px-3 py-2 bg-teal-100 border border-teal-500 text-teal-600 rounded-full shadow-sm hover:bg-teal-500 hover:text-white transition"
                            >
                            Se connecter
                            </NavLink>
                            <NavLink
                                to="/register"
                                className="px-3 py-2 bg-teal-100 border border-teal-500 text-teal-600 rounded-full shadow-sm hover:bg-teal-500 hover:text-white transition"
                            >
                                S’inscrire
                            </NavLink>
                        </div>
                    )} */}


                    {/*   <div className="relative hover:text-red-500">
                            <BiBell className="text-2xl" />
                            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">!</span>
                        </div> */}
                </div>
            </div>

            {/* Categories Navigation */}
            <div className="border-t border-gray-200 bg-white shadow-sm">
                <div
                    className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between md:justify-start gap-4">
                    {/* BOUTON BURGER + ICONES EN MOBILE */}
                    <div className="flex items-center space-x-4 md:hidden">
                        {/* Menu burger */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-700 text-2xl"
                        >
                        <FaBars/>
                        </button>

                        {/* Icônes de droite (Mobile uniquement) */}
                        <NavLink to="/cart" className="relative text-gray-700 hover:text-teal-600">
                            <FaShoppingBag className="text-xl"/>
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
            </span>
                            )}
                        </NavLink>

                        <NavLink to="/mon-compte" className="text-gray-700 hover:text-teal-600">
                            <FaBox className="text-xl"/>
                        </NavLink>

                        <NavLink to="/mon-compte" className="text-gray-700 hover:text-teal-600">
                            <FaUser className="text-xl"/>
                        </NavLink>
                    </div>


                    {/* CATEGORIES */}
                    <div className="relative group hidden md:block">
                        <button
                            className="bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-5 py-2 rounded-lg flex items-center gap-2 shadow hover:shadow-lg transition duration-300">
                            <FaBars className="text-lg"/>
                            <span className="font-semibold uppercase tracking-wide text-sm">Catégories</span>
                            <MdKeyboardArrowDown
                                className="transition-transform duration-300 group-hover:rotate-180"/>
                        </button>

                        {/* Menu visible au hover */}
                        <div
                            className="absolute left-0 mt-2 w-80 bg-white rounded-xl border border-gray-200 shadow-2xl z-50 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <ul className="py-2 divide-y divide-gray-200">
                                {categories.map((cat, index) => (
                                    <li
                                        key={index}
                                        onClick={() => navigate(`/categorie/${cat.nomCategorie}`)}
                                        className="flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-teal-50 hover:text-teal-700 cursor-pointer transition-all duration-200 group/item"
                                    >
                                        {/* Icône ou image (par défaut une pastille) */}
                                        {/* <div
                                                className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-400 to-green-400 flex items-center justify-center text-white text-sm font-bold shadow group-hover/item:scale-110 transform transition">
                                                {cat.nomCategorie.charAt(0).toUpperCase()}
                                            </div>*/}

                                        {/* Nom catégorie */}
                                        <div className="flex-1">
                                            <p className="font-medium  capitalize group-hover/item:text-teal-500">
                                                {cat.nomCategorie}
                                            </p>
                                            {/*   <p className="text-xs text-gray-400">Voir les produits</p>*/}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>


                    {/* LIENS NAVIGATION (desktop) */}
                    <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        {[
                            { label: "Accueil", to: "/" },
                            { label: "Produits", to: "/products" },
                            ...(isFournisseur ? [{ label: "Ajouter Produit", to: "/ajouter-produit" }] : []),
                            { label: "Blog", to: "/blog" },
                        ].map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    [
                                        "relative group px-1 py-1 transition-colors",
                                        isActive ? "text-teal-700 font-semibold" : "text-gray-700 hover:text-teal-600",
                                    ].join(" ")
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.label}
                                        {/* barre d’underline : pleine si actif, animée au hover sinon */}
                                        <span
                                            className={[
                                                "pointer-events-none absolute left-0 -bottom-1 h-[2px] bg-teal-600 transition-all duration-300",
                                                isActive ? "w-full" : "w-0 group-hover:w-full",
                                            ].join(" ")}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>



                    <div className="hidden md:flex ml-auto space-x-6 text-sm font-medium text-gray-600">

                        {/* 🛒 Cart with Hover Preview */}
                        <div
                            className="relative"
                            onMouseEnter={() => {
                                fetchCartPreview();
                                setShowCartPreview(true);
                            }}
                            onMouseLeave={() => setShowCartPreview(false)}>
                            <NavLink to="/cart" className="relative hover:text-blue-600">
                                <FaShoppingBag className="text-2xl"/>

                                {/* ---------------------------------------------------------- a modifier---------------------------------------------------------- */}
                                <span
                                    className="absolute -top-2 -right-2 text-[10px] min-w-[18px] h-[18px] px-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold rounded-full flex items-center justify-center shadow-md ring-2 ring-white animate-pulse"
                                >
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
                                                        <div
                                                            className="w-14 h-14 flex-shrink-0 rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                                                            <img
                                                                src={item.produitDTO.icon}
                                                                alt={item.produitDTO.name}
                                                                className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
                                                            />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="text-sm font-semibold truncate">{item.produitDTO.name}</p>
                                                            <p className="text-xs text-gray-500">{item.produitDTO.prix} DH
                                                                × {item.quantity}</p>
                                                        </div>
                                                        <button
                                                            className="text-red-500 text-xl absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition"
                                                            onMouseDown={async () => {
                                                                try {
                                                                    const cartId = localStorage.getItem("panierId");
                                                                    await axios.delete(`http://localhost:9097/panierItems/cart/${cartId}/item/${item.produitDTO.id}/remove`);
                                                                    fetchCartPreview();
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

                                            <div
                                                className="flex justify-between text-sm mt-1 font-bold border-t pt-2">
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
                                                    Voir Panier
                                                    <FaRegEye
                                                        className="opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-2 transition duration-300"/>

                                                </NavLink>
                                                <NavLink
                                                    to="/checkout"
                                                    className="group mt-4 w-1/2 bg-teal-400 hover:bg-green-400 text-white py-4 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300">
                                                    Finaliser
                                                    <FaCheck
                                                        className="opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-2 transition duration-300"/>

                                                </NavLink>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {isAuthenticated ? (
                            <NavLink
                                to="/mon-compte"
                                className="relative group text-gray-600 hover:text-teal-600 transition"
                                title="Mon Compte">
                                <FaUser  className="text-xl"/>
                                <span
                                    className="absolute left-1/2 transform -translate-x-1/2 -bottom-5 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 text-teal-600">
                                   Compte
                                </span>
                            </NavLink>
                        ) : null}




                        {isAuthenticated ? (
                            <NavLink
                                to="/mon-compte"
                                className="relative group text-gray-600 hover:text-teal-600 transition"
                                title="Mes Commandes">
                                <FaBox className="text-xl"/>
                                <span
                                    className="absolute left-1/2 transform -translate-x-1/2 -bottom-5 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 text-teal-600">
                                    Commandes
                                </span>
                            </NavLink>
                        ) : null}


                    </div>

                </div>

                {/* MOBILE MENU (affiché uniquement si ouvert) */}
                {isMobileMenuOpen && (
                    <div
                        className="md:hidden px-4 py-5 bg-white border-t rounded-b-xl shadow-2xl animate-fade-in-down space-y-3">
                        {/* Bouton Catégories mobile */}
                        <button
                            onClick={toggleCategories}
                            className="flex items-center gap-2 w-full text-left px-4 py-2 bg-teal-50 text-teal-700 font-medium rounded-md hover:bg-teal-100 transition"
                        >
                            <FaBars className="text-teal-600"/>
                            <span>Catégories</span>
                        </button>

                        {showCategories && (
                            <ul className="pl-6 pt-1 space-y-1 border-l-2 border-teal-300">
                                {categories.map((cat, index) => (
                                    <li
                                        key={index}
                                        className="text-gray-700 text-sm hover:text-teal-600 transition cursor-pointer"
                                    >
                                        {cat}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* Liens de navigation mobile */}
                        <div className="space-y-1">
                            <NavLink
                                to="/"
                                className={({isActive}) =>
                                    `block px-4 py-2 rounded font-medium transition ${
                                        isActive
                                            ? 'bg-teal-100 text-teal-700'
                                            : 'text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                                    }`
                                }
                            >
                                🏠 Accueil
                            </NavLink>

                            <NavLink
                                to="/products"
                                className={({isActive}) =>
                                    `block px-4 py-2 rounded font-medium transition ${
                                        isActive
                                            ? 'bg-teal-100 text-teal-700'
                                            : 'text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                                    }`
                                }
                            >
                                🛍️ Produits
                            </NavLink>


                            {isFournisseur && (
                                <NavLink
                                    to="/ajouter-produit"
                                    className={({isActive}) =>
                                        `block px-4 py-2 rounded font-medium transition ${
                                            isActive
                                                ? 'bg-teal-100 text-teal-700'
                                                : 'text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                                        }`
                                    }
                                >
                                    ➕ Ajouter Produit
                                </NavLink>
                            )}


                            <NavLink
                                to="/faq"
                                className={({isActive}) =>
                                    `block px-4 py-2 rounded font-medium transition ${
                                        isActive
                                            ? 'bg-teal-100 text-teal-700'
                                            : 'text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                                    }`
                                }
                            >
                                ❓ FAQ
                            </NavLink>

                            <NavLink
                                to="/contact"
                                className={({isActive}) =>
                                    `block px-4 py-2 rounded font-medium transition ${
                                        isActive
                                            ? 'bg-teal-100 text-teal-700'
                                            : 'text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                                    }`
                                }
                            >
                                📞 Contact
                            </NavLink>


                        </div>

                    </div>
                )}

            </div>

        </header>
    );
};

export default NavBar;