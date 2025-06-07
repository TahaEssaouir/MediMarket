import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';

const ProductDetails = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const [produit, setProduit] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:9097/produits/getProduitsEndCategorie/${name}`);
                console.log("Réponse backend :", res.data); // 👈 ajoute ceci
                if (res.data && res.data.produit) {
                    setProduit(res.data.produit);
                } else {
                    console.warn("Produit introuvable ou vide");
                }
            } catch (err) {
                console.error("Erreur lors du chargement du produit :", err);
            }
        };
        fetchProduct();
    }, [name]);
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:9097/produits/getProduitsEndCategorie/${name}`);
                console.log("Réponse backend :", res.data); // 👈 ajoute ceci
                if (res.data && res.data.produit) {
                    setProduit(res.data.produit);
                } else {
                    console.warn("Produit introuvable ou vide");
                }
            } catch (err) {
                console.error("Erreur lors du chargement du produit :", err);
            }
        };
        fetchProduct();
    }, [name]);
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:9097/produits/getProduitsEndCategorie/${name}`);
                console.log("Réponse backend :", res.data); // 👈 ajoute ceci
                if (res.data && res.data.produit) {
                    setProduit(res.data.produit);
                } else {
                    console.warn("Produit introuvable ou vide");
                }
            } catch (err) {
                console.error("Erreur lors du chargement du produit :", err);
            }
        };
        fetchProduct();
    }, [name]);
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:9097/produits/getProduitsEndCategorie/${name}`);
                console.log("Réponse backend :", res.data); // 👈 ajoute ceci
                if (res.data && res.data.produit) {
                    setProduit(res.data.produit);
                } else {
                    console.warn("Produit introuvable ou vide");
                }
            } catch (err) {
                console.error("Erreur lors du chargement du produit :", err);
            }
        };
        fetchProduct();
    }, [name]);



    const handleAddToCart = async () => {
        try {
            const token = localStorage.getItem("token");
            await axios.post(`http://localhost:9097/panierItems/item/add`, null, {
                params: {
                    productId: produit.id,
                    quantity: 1
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            toast.success("Produit ajouté au panier !");
        } catch (err) {
            console.error("Erreur ajout panier :", err);
            toast.error("Erreur lors de l’ajout au panier !");
        }
    };

    if (!produit) {
        return <div className="text-center py-10 text-gray-500">Chargement du produit...</div>;
    }

    return (
        <div className="max-w-5xl mx-auto px-6 py-12 relative">
            <h1 className="text-3xl font-bold text-green-600 mb-2">Details du Produit :</h1>
            <button
                onClick={() => navigate("/products")}
                className="absolute  bg-red-100  top-4 right-4 bg-red-500 hover:bg-red-700 text-white px-4 py-1 rounded text-sm shadow">
                ✕ Fermer
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <img src={produit.icon} alt={produit.name} className="w-full h-auto object-contain rounded shadow"/>
                <div>

                    <h1 className="text-2xl font-bold text-gray-600 mb-2">{produit.name}</h1>
                    <p className="text-xl font-bold text-teal-600 mb-4">{produit.prix} DH</p>
                    <p className="text-gray-700 mb-4 text-lg">{produit.description}</p>
                    {produit.categorie && (
                        <p className="text-sm text-gray-500 mb-2">
                            CATÉGORIES : <span
                            className="text-teal-600 font-semibold">{produit.categorie.nomCategorie}</span>
                        </p>
                    )}
                    <button
                        onClick={handleAddToCart}
                        className="group mt-4 w-1/2 bg-teal-400 hover:bg-green-400 text-white py-2 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300">
                        <span>Ajouter au panier</span>
                        <FaShoppingCart
                            className="opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition duration-300"/>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
