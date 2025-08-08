import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaCheck } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Cart = () => {
    const cartId = localStorage.getItem("panierId");
    const FREE_SHIPPING_THRESHOLD = 500;

    const [cart, setCart] = useState(null);
    const [shippingCost, setShippingCost] = useState(35);
    const handleShippingChange = (cost) => {
        setShippingCost(cost);
        localStorage.setItem("shippingCost", cost); // 👈 Stocker dans localStorage
    };

    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const res = await axios.get(`http://localhost:9097/carts/${cartId}/my-cart`);
            setCart(res.data.data);
        } catch (err) {
            console.error("Erreur chargement panier :", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleQuantityChange = async (productId, quantity) => {
        if (quantity < 1) return;
        await axios.put(`http://localhost:9097/panierItems/cart/${cartId}/item/${productId}/update`, null, {
            params: { quantity }
        });
        fetchCart();
    };

    const handleRemoveItem = async (productId) => {
        await axios.delete(`http://localhost:9097/panierItems/cart/${cartId}/item/${productId}/remove`);
        fetchCart();
    };

    const totalAmount = cart?.lignePaniers?.reduce((acc, item) => acc + item.produitDTO.prix * item.quantity, 0) || 0;
    const total = totalAmount + shippingCost;
    const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalAmount);
    const progress = Math.min((totalAmount / FREE_SHIPPING_THRESHOLD) * 100, 100);

    if (loading) return <div className="text-center py-10 text-gray-500">Chargement du panier...</div>;

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-10">
            {/* COLONNE GAUCHE - Articles */}
            <div className="md:col-span-2">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">🛒 Mon Panier</h1>

                <div className="bg-blue-50 border border-blue-300 p-4 rounded-lg mb-6 shadow-sm">
                    <p className="text-blue-800 font-semibold">
                        Il vous reste <strong>{amountRemaining.toFixed(2)} DH</strong> pour la livraison gratuite !
                    </p>
                    <div className="w-full h-2 bg-white rounded-full mt-2">
                        <div className="bg-green-500 h-full rounded-full" style={{width: `${progress}%`}}/>
                    </div>
                </div>

                <div className="space-y-6">
                    {cart.lignePaniers.map(item => (
                        <div key={item.id} className="flex items-center justify-between border-b pb-6">
                            <div className="flex items-center space-x-4">
                                <div
                                    className="w-20 h-20 rounded-xl overflow-hidden border border-gray-200 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                                    <img
                                        src={item.produitDTO.icon}
                                        alt={item.produitDTO.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-700">{item.produitDTO.name}</h3>
                                    <p className="text-teal-600">{item.produitDTO.prix} DH × {item.quantity}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => handleQuantityChange(item.produitDTO.id, item.quantity - 1)}
                                    className="bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition transform hover:scale-105 px-2 py-1 rounded"
                                    title="Diminuer"
                                >
                                    −
                                </button>
                                <span className="px-2">{item.quantity}</span>
                                <button
                                    onClick={() => handleQuantityChange(item.produitDTO.id, item.quantity + 1)}
                                    className="bg-green-100 text-green-600 hover:bg-green-500 hover:text-white transition transform hover:scale-105 px-2 py-1 rounded"
                                    title="Augmenter"
                                >
                                    +
                                </button>
                                <span className="font-semibold text-teal-700">
                        {(item.produitDTO.prix * item.quantity).toFixed(2)} DH
                        </span>
                                <button
                                    onClick={() => handleRemoveItem(item.produitDTO.id)}
                                    className="p-2 rounded-full bg-gray-100 hover:bg-red-100 transition duration-300 group"
                                    title="Supprimer le produit"
                                >
                                    <FaTrash
                                        className="text-gray-500 group-hover:text-red-600 transition-transform duration-300 group-hover:scale-110"/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* COLONNE DROITE - Récapitulatif */}
            <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-200 ring-1 ring-teal-100 flex flex-col min-h-[400px]">
                <h2 className="text-2xl font-extrabold text-teal-700 mb-6 text-center">Résumé de la commande</h2>

                <div className="space-y-12 text-sm text-gray-700 flex-grow">
                    <div className="flex justify-between">
                        <span>Sous-total</span>
                        <span className="font-bold text-gray-800">{totalAmount.toFixed(2)} DH</span>
                    </div>

                    <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-sm space-y-2 shadow-sm">
                        <p className="font-semibold text-teal-800">Options de livraison</p>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="shipping"
                                checked={shippingCost === 35}
                                onChange={() => handleShippingChange(35)}
                                className="text-teal-600"
                            />
                            <span className="ml-2">Autres villes <span
                                className="font-medium text-gray-700">35 DH</span></span>
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="shipping"
                                checked={shippingCost === 20}
                                onChange={() => handleShippingChange(20)}
                                className="text-teal-600"
                            />
                            <span className="ml-2">Casablanca <span
                                className="font-medium text-gray-700">20 DH</span></span>
                        </label>

                    </div>

                    <div className="flex justify-between items-center pt-2 text-base font-bold border-t border-dashed">
                        <span>Total TTC</span>
                        <span className="text-green-600">{total.toFixed(2)} DH</span>
                    </div>
                </div>

                {/* BOUTON fixé en bas */}
                <NavLink
                    to="/checkout"
                    className="mt-6 w-full bg-gradient-to-r bg-teal-400 hover:bg-green-400 text-white py-3 rounded-xl text-center font-bold text-sm shadow-md transition-all duration-300 tracking-wide"
                >
                    <FaCheck className="inline-block mr-2" />
                    Finaliser La Commande
                </NavLink>
            </div>


        </div>
    );
};

export default Cart;
