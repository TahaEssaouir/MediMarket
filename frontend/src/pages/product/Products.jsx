
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaEye, FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';
import { useCart } from "../../context/CartContext.jsx";

const Products = () => {
    const [produits, setProduits] = useState([]);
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
                params: {
                    productId,
                    quantity: 1
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            updateCartCount(); // 🔁 MAJ immédiate du NavBar
            toast.success("Produit ajouté au panier !");
        } catch (error) {
            console.error("Erreur ajout panier:", error);
            toast.error("Erreur lors de l’ajout au panier !");
        }
    };


    {/*  const [userId, setUserId] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            setUserId(payload.id); // ou .userId selon ton token
        }
    }, []); */}


    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold text-center text-gray-700 mb-10">TOUS LES PRODUITS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {produits.map(prod => (
                    <div key={prod.id} className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                        {/* Zone image + hover */}
                        <div className="relative">
                            <img src={prod.icon} alt={prod.name} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 flex items-center justify-center bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                <Link to={`/products/${prod.id}`} className="z-20">
                                    <div className="bg-white p-3 rounded-full shadow hover:scale-110 transition">
                                        <FaEye className="text-teal-600 text-xl" />
                                    </div>
                                </Link>

                                {/*  <Link to={`/update-produit/${prod.id}`} className="text-blue-500 hover:underline text-sm mt-2 block">
                                    Modifier
                                </Link>*/}

                            </div>
                        </div>

                        {/* Infos produit */}
                        <div className="p-4">
                            <h3 className="text-md font-semibold text-gray-800">{prod.name}</h3>
                            <p className="text-teal-600 font-bold text-sm mt-1">{prod.prix} DH</p>
                            <p className="text-sm text-gray-600">{prod.description}</p>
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
                                <FaShoppingCart className="opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition duration-300" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
