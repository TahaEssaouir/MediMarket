import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaEye, FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';
import { useCart } from "../../context/CartContext.jsx";

const Products = () => {
    const [produits, setProduits] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const produitsParPage = 40;
    const { updateCartCount } = useCart();

    useEffect(() => {
        const fetchProduits = async () => {
            try {
                const res = await axios.get("http://localhost:9097/produits/all");
                if (res.data.produitList) {
                    setProduits(res.data.produitList);
                }
            } catch (error) {
                console.error("Erreur lors du chargement des produits", error);
            }
        };

        fetchProduits();
    }, []);

    const handleAddToCart = async (productId) => {
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:9097/panierItems/item/add", null, {
                params: { productId, quantity: 1 },
                headers: { Authorization: `Bearer ${token}` }
            });
            updateCartCount();
            toast.success("Produit ajouté au panier !");
        } catch (error) {
            console.error("Erreur ajout panier:", error);
            toast.error("Erreur lors de l’ajout au panier ! Veuillez vous connecter ! ");
        }
    };

    // Pagination logic
    const indexOfLastProduct = currentPage * produitsParPage;
    const indexOfFirstProduct = indexOfLastProduct - produitsParPage;
    const produitsActuels = produits.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(produits.length / produitsParPage);

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold text-center text-gray-700 mb-10">TOUS LES PRODUITS</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {produitsActuels.map(prod => (
                    <div key={prod.id} className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
                        <div className="relative">
                            <img src={prod.icon} alt={prod.name} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 flex items-center justify-center bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                <Link to={`/products/${prod.id}`} className="z-20">
                                    <div className="bg-white p-3 rounded-full shadow hover:scale-110 transition">
                                        <FaEye className="text-teal-600 text-xl" />
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <div className="p-4">
                            <h3 className="text-md font-semibold text-gray-800">{prod.name}</h3>
                            <p className="text-teal-500 font-bold text-sm mt-1">{prod.prix} DH</p>
                            <p className="text-sm text-gray-600 line-clamp-3 h-[60px] overflow-hidden">{prod.description}</p>
                            {prod.stockEpuise ? (
                                <p className="text-red-500 font-semibold text-xs mt-2">STOCK ÉPUISÉ</p>
                            ) : (
                                <p className="text-green-600 font-semibold text-xs mt-2">EN STOCK</p>
                            )}

                            <ul className="text-xs text-gray-600 mt-2 space-y-1">
                                <li>✓ LIVRAISON PARTOUT AU MAROC</li>
                                <li>✓ FLEXIBILITÉ DE PAIEMENT</li>
                                <li>✓ PAIEMENT CASH À LA LIVRAISON</li>
                            </ul>
                            <button
                                onClick={() => handleAddToCart(prod.id)}
                                className={`group mt-4 w-full py-2 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300
        ${prod.stockEpuise ? 'bg-red-400 cursor-not-allowed text-white' : 'bg-teal-400 hover:bg-green-400 text-white'}`}
                                disabled={prod.stockEpuise}
                            >
                                <span>Ajouter au panier</span>
                                <FaShoppingCart
                                    className={`transition duration-300 ${prod.stockEpuise ? 'opacity-0' : 'opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'}`}/>
                            </button>

                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-12 space-x-2">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                        className="w-9 h-9 flex items-center justify-center rounded border bg-white text-gray-500 hover:bg-teal-100 transition"
                    >
                        ←
                    </button>

                    {Array.from({ length: totalPages }).map((_, i) => (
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
                        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                        className="w-9 h-9 flex items-center justify-center rounded border bg-white text-gray-500 hover:bg-teal-100 transition"
                    >
                        →
                    </button>
                </div>
            )}
        </div>
    );
};

export default Products;
