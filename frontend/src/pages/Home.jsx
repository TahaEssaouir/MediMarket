import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight, FaShoppingCart, FaEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";

const PrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute z-30 left-4 top-1/2 transform -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow-lg w-10 h-10 flex items-center justify-center"
    >
        <FaChevronLeft className="text-xl" />
    </button>
);

const NextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute z-30 right-4 top-1/2 transform -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow-lg w-10 h-10 flex items-center justify-center"
    >
        <FaChevronRight className="text-xl" />
    </button>
);

const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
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
                setBanners(list.slice(0, 3)); // 3 premiers pour les bannières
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
                params: {
                    productId,
                    quantity: 1
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            updateCartCount();
            toast.success("Produit ajouté au panier !");
        } catch (err) {
            toast.error("Erreur lors de l’ajout au panier !");
        }
    };

    return (
        <div className="w-full max-w-full overflow-hidden">
            {/* 🖼️ Banner Slider */}
            <Slider {...sliderSettings}>
                {banners.map((banner, i) => (
                    <div key={i} className="relative w-full h-[600px] overflow-hidden">
                        <img
                            src={banner.icon}
                            alt={banner.name}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 z-10"/>
                        <div
                            className="relative z-20 flex flex-col items-center justify-center text-center h-full px-6 md:px-20 text-white space-y-6">
                            <h1 className="text-4xl md:text-5xl font-extrabold">{banner.name}</h1>
                            <p className="text-base md:text-lg max-w-2xl text-gray-100">{banner.description}</p>
                            <button
                                onClick={() => navigate(`/products/${banner.id}`)}
                                className="bg-white text-teal-700 px-6 py-3 rounded-xl font-semibold hover:bg-teal-100 transition-all shadow-md hover:scale-105 duration-300"
                            >
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </Slider>

            {/* 🛍️ Section produits populaires */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">🛍️ Nos Sélections</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                    {produits.slice(0, 8).map((prod) => (
                        <div key={prod.id}
                             className="relative flex flex-col items-center bg-gradient-to-b from-teal-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition">

                            {/* Image ronde */}
                            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-teal-500 mb-4">
                                <img src={prod.icon} alt={prod.name} className="w-full h-full object-cover"/>
                            </div>

                            {/* Zone texte */}
                            <div className="text-center space-y-2">
                                <h3 className="text-lg font-bold text-teal-700">{prod.name}</h3>
                                <p className="text-sm text-gray-600 line-clamp-3">{prod.description}</p>
                                <p className="text-teal-600 font-bold">{prod.prix} DH</p>
                            </div>

                            {/* Bouton shop now */}
                            <button
                                onClick={() => navigate(`/products/${prod.id}`)}
                                className="mt-4 bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition"
                            >
                                Shop Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>


        </div>
    );
};

export default Home;
