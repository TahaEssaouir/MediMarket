import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {FaCheck, FaTrash} from 'react-icons/fa';
import {NavLink} from "react-router-dom";

const Cart = () => {
    const cartId = localStorage.getItem("panierId");

    const FREE_SHIPPING_THRESHOLD = 500;
    const [cart, setCart] = useState(null);
    const [shippingCost, setShippingCost] = useState(35); // Autres villes par défaut
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const res = await axios.get(`http://localhost:9097/carts/${cartId}/my-cart`);
            setCart(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Erreur chargement panier :", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleQuantityChange = async (productId, quantity) => {
        if (quantity < 1) return;
        try {
            await axios.put(`http://localhost:9097/panierItems/cart/${cartId}/item/${productId}/update`, null, {
                params: { quantity }
            });
            fetchCart();
        } catch (err) {
            console.error("Erreur maj quantité :", err);
        }
    };

    const handleRemoveItem = async (productId) => {
        try {
            await axios.delete(`http://localhost:9097/panierItems/cart/${cartId}/item/${productId}/remove`);
            fetchCart();
        } catch (err) {
            console.error("Erreur suppression produit :", err);
        }
    };

    const totalAmount = cart?.lignePaniers?.reduce((acc, item) => acc + item.produitDTO.prix * item.quantity, 0) || 0;
    const total = totalAmount + shippingCost;
    const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalAmount);
    const progress = Math.min((totalAmount / FREE_SHIPPING_THRESHOLD) * 100, 100);

    if (loading) return <div className="text-center py-10 text-gray-500">Chargement du panier...</div>;

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <h1 className="text-3xl text-gray-600 font-bold mb-6">CART</h1>

                <div className="bg-blue-100 border border-dashed border-blue-400 p-4 rounded mb-6">
                    <p className="text-blue-800 font-semibold text-sm">
                        Buy {amountRemaining.toFixed(2)} DH more to enjoy FREE Shipping
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                        <div className="flex-1 h-2 rounded bg-white overflow-hidden">
                            <div className="h-full bg-green-500 transition-all" style={{ width: `${progress}%` }}></div>
                        </div>
                        <span className="text-xl">🚚</span>
                    </div>
                </div>

                {cart.lignePaniers.map(item => (
                    <div key={item.id} className="flex items-center justify-between border-b py-4">
                        <div className="flex items-center space-x-4">
                            <img src={item.produitDTO.icon} alt={item.produitDTO.name} className="w-16 h-16 object-contain rounded" />
                            <div>
                                <h3 className="font-semibold">{item.produitDTO.name}</h3>
                                {/*    <p className="text-sm text-gray-500">VENDOR:</p> */}
                                <p className="text-teal-600">{item.produitDTO.prix} DH x {item.quantity}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center border rounded px-2">
                                <button onClick={() => handleQuantityChange(item.produitDTO.id, item.quantity - 1)}
                                        className="px-2 py-1 hover:bg-red-100 text-red-600 transition-colors duration-200 rounded cursor-pointer">−</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => handleQuantityChange(item.produitDTO.id, item.quantity + 1)}
                                        className="px-2 py-1 hover:bg-green-100 text-green-600 transition-colors duration-200 rounded cursor-pointer">+</button>
                            </div>
                            <div className="text-teal-700 font-semibold">{(item.produitDTO.prix * item.quantity).toFixed(2)} DH</div>
                            <button onClick={() => handleRemoveItem(item.produitDTO.id)} className="text-gray-500 hover:text-red-600">
                                <FaTrash />
                            </button>
                        </div>
                    </div>
                ))}

                {/* <div className="flex items-center space-x-3 mt-6">
                    <input type="text" placeholder="Coupon code" className="border px-4 py-2 rounded w-full max-w-xs" />
                    <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded">Apply coupon</button>
                    <button onClick={fetchCart} className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded">Update cart</button>
                </div>*/}
            </div>

            {/* Cart Totals */}
            <div className="bg-white shadow rounded p-6">
                <h2 className="text-xl font-semibold mb-4">Cart totals</h2>
                <div className="flex justify-between text-sm mb-2">
                    <span>SUBTOTAL:</span>
                    <span className="font-bold text-teal-600">{totalAmount.toFixed(2)} DH</span>
                </div>

                <div className="mt-4 text-sm border rounded p-4 mb-4">
                    <p className="font-semibold mb-2">Shipping:</p>
                    <label className="block mb-1">
                        <input
                            type="radio"
                            name="shipping"
                            className="mr-2"
                            checked={shippingCost === 35}
                            onChange={() => setShippingCost(35)}
                        />
                        Autres villes: <span className="font-semibold">35,00 DH</span>
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="shipping"
                            className="mr-2"
                            checked={shippingCost === 20}
                            onChange={() => setShippingCost(20)}
                        />
                        Casablanca: <span className="font-semibold">20,00 DH</span>
                    </label>
                    <p className="text-gray-500 text-xs mt-2">Shipping options will be updated during checkout.</p>
                </div>

                <div className="flex justify-between mb-6">
                    <span className="font-semibold">TOTAL</span>
                    <span className="text-teal-700 font-bold">{total.toFixed(2)} DH</span>
                </div>

                <NavLink
                    to="/checkout"
                    className="group mt-4 w-1/2 bg-teal-400 hover:bg-green-400 text-white py-4 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300">
                    Checkout
                    <FaCheck
                        className="opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-2 transition duration-300"/>

                </NavLink>
            </div>
        </div>
    );
};

export default Cart;