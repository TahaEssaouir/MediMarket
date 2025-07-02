import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {FaChevronLeft, FaChevronRight, FaEye, FaPumpSoap, FaShoppingCart, FaTooth, FaTshirt

} from "react-icons/fa";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import {MdAccessible, MdCategory, MdMonitorHeart} from "react-icons/md"; // ou une autre icône
import {GiMedicalDrip, GiMedicinePills, GiStethoscope} from "react-icons/gi";
import {TbWheelchair} from "react-icons/tb";
import AvisClientsHome from "../context/AvisClientsHome.jsx";
import ConseilsSection from "../context/ConseilsSection.jsx";




const PrevArrow = ({ onClick }) => (
    <button onClick={onClick} className="absolute z-30 left-4 top-1/2 -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow w-10 h-10 flex items-center justify-center">
        <FaChevronLeft className="text-xl" />
    </button>
);

const NextArrow = ({ onClick }) => (
    <button onClick={onClick} className="absolute z-30 right-4 top-1/2 -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow w-10 h-10 flex items-center justify-center">
        <FaChevronRight className="text-xl" />
    </button>
);

const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    cssEase: "ease-in-out",
};

const Home = () => {
    const [banners, setBanners] = useState([]);
    const [produits, setProduits] = useState([]);
    const navigate = useNavigate();
    const { updateCartCount } = useCart();

    useEffect(() => {
        const fetchProduits = async () => {
            try {
                const res = await axios.get("http://localhost:9097/produits/all");
                const list = res.data.produitList || [];
                setProduits(list);
                setBanners(list.slice(0, 3));
            } catch (err) {
                console.error("Erreur chargement produits :", err);
            }
        };
        fetchProduits();
    }, []);

    const handleAddToCart = async (productId) => {
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:9097/panierItems/item/add", null, {
                params: { productId, quantity: 1 },
                headers: { Authorization: `Bearer ${token}` },
            });
            updateCartCount();
            toast.success("Produit ajouté au panier !");
        } catch (err) {
            toast.error("Erreur lors de l’ajout au panier ! Veuillez vous connecter !");
        }
    };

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

    const iconByCategory = {

        "Appareillage": <MdMonitorHeart className="text-4xl text-teal-600" />,
        "Consommable Dentaire": <FaTooth className="text-4xl text-teal-600" />,
        "Consommables Médicaux": <GiStethoscope  className="text-4xl text-teal-600" />,
        "Habillement": <FaTshirt className="text-4xl text-teal-600" />,
        "Aide à la Marche": <TbWheelchair className="text-4xl text-teal-600" />,
        "Parapharmacie": <FaPumpSoap     className="text-4xl text-teal-600" />,

    };

    //pagination
    const [currentPage, setCurrentPage] = useState(1);
    const produitsParPage = 4;
    const bestSellersRef = useRef(null);


// tri des meilleures ventes (ex. basé sur la quantité en stock)
    const produitsMeilleuresVentes = [...produits]
        .sort((a, b) => b.quantite - a.quantite)
        .slice(0, 20); // facultatif : limiter à 20 produits

    const nbPages = Math.ceil(produitsMeilleuresVentes.length / produitsParPage);
    const indexOfLast = currentPage * produitsParPage;
    const indexOfFirst = indexOfLast - produitsParPage;
    const produitsActuels = produitsMeilleuresVentes.slice(indexOfFirst, indexOfLast);

// reset scroll au changement de page
    useEffect(() => {
        if (bestSellersRef.current) {
            bestSellersRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [currentPage]);


    return (
        <div className="w-full max-w-full overflow-hidden">
            {/* BANNER */}
            <Slider {...sliderSettings}>
                {banners.map((banner, i) => (
                    <div
                        key={i}
                        className="relative w-full h-[600px] md:h-[680px] bg-gradient-to-br from-[#04313C] via-[#0e1e26] to-[#1b0033] text-white overflow-hidden"
                    >
                        {/* Arrière-plan halo pour l'image */}
                        <div
                            className="absolute w-[900px] h-[900px] bg-teal-400/10 rounded-full blur-[200px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 animate-pulse"></div>

                        {/* Contenu principal */}
                        <div
                            className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 h-full px-6 md:px-16">
                            {/* Texte à gauche */}
                            <div className="max-w-xl space-y-5">
                                <p className="text-sm text-[#ff3c6c] font-semibold uppercase tracking-wide">
                                    Offrir à votre monde les meilleurs produits médicales.
                                </p>
                                <h1 className="text-4xl md:text-5xl font-black leading-tight uppercase text-white">
                                    {banner.name}
                                </h1>
                                <p className="text-gray-200 text-md md:text-lg tracking-wide max-w-md">
                                    {banner.description}
                                </p>
                                <button
                                    onClick={() => navigate(`/products/${banner.id}`)}
                                    className="group mt-4 px-6 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-emerald-600 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                                >
                                    <span>Voir le produit</span>

                                </button>

                            </div>

                            {/* Image produit avec halo et ombre élargi */}
                            <div className="relative mt-10 md:mt-0 group transition-transform duration-500">
                                {/* Halo lumineux vert autour (animé) */}
                                <div
                                    className="absolute inset-0 rounded-full animate-ping-slow bg-teal-400/30 blur-3xl scale-110 z-0"/>

                                {/* Cercle image + glow vert + hover zoom */}
                                <div
                                    className="relative w-[520px] h-[520px] bg-white rounded-full shadow-[0_0_100px_#14b8a6aa] flex items-center justify-center z-10 overflow-hidden transition-all duration-500">
                                    <img
                                        src={banner.icon}
                                        alt={banner.name}
                                        className="w-[600px] h-[600px] object-contain transition-transform duration-500 group-hover:scale-110"
                                    />

                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </Slider>

            {/* SECTION CATÉGORIES */}
            <div className="max-w-7xl mx-auto px-4 py-20">
                {/* Titre avec effet stylisé */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-3 justify-center">
                        <MdCategory className="text-4xl text-teal-500 drop-shadow"/>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight uppercase">
                            Catégories
                        </h2>
                    </div>
                </div>


                {/* Cartes Catégories */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            onClick={() => navigate(`/categorie/${cat.nomCategorie}`)}
                            className="relative bg-white/60 backdrop-blur-md border border-teal-100 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 group cursor-pointer overflow-hidden p-6 flex flex-col items-center text-center"
                        >
                            {/* Halo glow */}
                            <div
                                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-100/30 to-green-100/10 opacity-0 group-hover:opacity-100 transition-all duration-500 z-0"/>

                            {/* Icône par catégorie */}
                            <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                                {iconByCategory[cat.nomCategorie] ||
                                    <GiStethoscope className="text-4xl text-teal-600"/>}
                            </div>

                            {/* Nom catégorie */}
                            <p className="relative z-10 font-semibold text-gray-800 capitalize group-hover:text-teal-600 transition duration-300">
                                {cat.nomCategorie}
                            </p>
                        </div>
                    ))}

                </div>
            </div>


            {/* SECTION DEVENIR VENDEUR */}
            <div className="max-w-7xl mx-auto px-4">
                <div
                    className="bg-teal-400 text-white rounded-xl shadow-md flex flex-col md:flex-row items-center justify-between p-6 md:p-10 mb-16">
                    <div className="flex items-center gap-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none"
                             viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M12 11c0 .265-.105.52-.293.707l-2 2A1 1 0 018 13V9a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1.707.707l-2-2A1 1 0 0112 11z"/>
                        </svg>
                        <div>
                            <p className="font-bold text-lg md:text-3xl">Devenir Un Fournisseur</p>
                            <p className="text-sm md:text-xl">Les fournisseurs peuvent publier leurs produits et gérer
                                leur boutique
                                via une interface conçue pour faciliter leur activité.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate("/mon-compte")}
                        className="mt-4 md:mt-0 px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-blue-900 hover:text-white transition"
                    >
                        Maintenant
                    </button>
                </div>
            </div>


            {/* SECTION MEILLEURES VENTES */}
            <div ref={bestSellersRef} className="max-w-7xl  mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold md:text-5xl text-center text-gray-700 mb-10">🌟 Meilleures Ventes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {produitsActuels.map((prod) => (
                        <div
                            key={prod.id}
                            className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                        >
                            {/* Image + effet hover */}
                            <div className="relative">
                                <img
                                    src={prod.icon}
                                    alt={prod.name}
                                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                <div
                                    className="absolute inset-0 flex items-center justify-center bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    <button
                                        onClick={() => navigate(`/products/${prod.id}`)}
                                        className="bg-white p-3 rounded-full shadow hover:scale-110 transition z-20"
                                    >
                                        <FaEye className="text-teal-600 text-xl"/>
                                    </button>
                                </div>
                            </div>

                            {/* Infos produit */}
                            <div className="p-4">
                                <h3 className="text-md font-semibold text-gray-800">{prod.name}</h3>
                                <p className="text-teal-500 font-bold text-sm mt-1">{prod.prix} DH</p>
                                <p className="text-sm text-gray-600 line-clamp-3 h-[60px] overflow-hidden">{prod.description}</p>
                                <p className="text-green-600 font-semibold text-xs mt-2">IN STOCK</p>
                                <ul className="text-xs text-gray-600 mt-2 space-y-1">
                                    <li>✓ LIVRAISON PARTOUT AU MAROC</li>
                                    <li>✓ FLEXIBILITÉ DE PAIEMENT</li>
                                    <li>✓ PAIEMENT CASH À LA LIVRAISON</li>
                                </ul>
                                <button
                                    onClick={() => handleAddToCart(prod.id)}
                                    className="group mt-4 w-full bg-teal-400 hover:bg-green-400 text-white py-2 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300"
                                >
                                    <span>Ajouter au panier</span>
                                    <FaShoppingCart
                                        className="opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition duration-300"/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* PAGINATION */}
                {nbPages > 1 && (
                    <div className="flex items-center justify-center mt-12 space-x-2">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            className="w-9 h-9 flex items-center justify-center rounded border bg-white text-gray-500 hover:bg-teal-100 transition"
                        >
                            ←
                        </button>

                        {Array.from({length: nbPages}).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`w-9 h-9 text-sm font-semibold rounded ${
                                    currentPage === i + 1
                                        ? "bg-teal-500 text-white shadow"
                                        : "bg-white text-gray-700 border hover:bg-teal-50"
                                }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(nbPages, prev + 1))}
                            className="w-9 h-9 flex items-center justify-center rounded border bg-white text-gray-500 hover:bg-teal-100 transition"
                        >
                            →
                        </button>
                    </div>
                )}
            </div>

            <AvisClientsHome/>

            <ConseilsSection/>

        </div>
    );
};

export default Home;
