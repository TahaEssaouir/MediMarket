import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetailsName = () => {
    const { slug } = useParams();
    const [produit, setProduit] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:9097/produits/get-by-titre/${slug}`)
            .then(res => {
                const firstProduit = res.data.produitList?.[0];
                if (firstProduit) setProduit(firstProduit);
            })
            .catch(err => {
                console.error("Erreur chargement produit :", err);
            });
    }, [slug]);

    if (!produit) {
        return <div className="text-center py-10">Chargement du produit...</div>;
    }

    return (
        <div className="max-w-6xl mx-auto py-10 px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image produit */}
            <div className="flex justify-center">
                <img src={produit.icon} alt={produit.name} className="w-80 h-80 object-contain border rounded" />
            </div>

            {/* Infos produit */}
            <div className="space-y-4">
                <h1 className="text-2xl font-bold text-gray-800 uppercase">{produit.name}</h1>
                <p className="text-sm text-gray-600">{produit.description}</p>
                <div className="text-lg space-x-3">
                    {produit.ancienPrix && (
                        <span className="text-gray-400 line-through">{produit.ancienPrix} DH</span>
                    )}
                    <span className="text-teal-600 font-bold">{produit.prix} DH</span>
                </div>
                <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded">
                    Ajouter au panier
                </button>
            </div>
        </div>
    );
};

export default ProductDetailsName;
