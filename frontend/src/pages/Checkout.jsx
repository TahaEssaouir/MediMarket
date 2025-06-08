import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Checkout = () => {
    const [adresseLivraison, setAdresseLivraison] = useState("");
    const [shippingCost, setShippingCost] = useState(35);
    const [cart, setCart] = useState(null);

    const userId = localStorage.getItem("userId");
    const cartId = localStorage.getItem("panierId");

    const fetchCart = async () => {
        try {
            const res = await axios.get(`http://localhost:9097/carts/${cartId}/my-cart`);
            setCart(res.data.data);
        } catch (err) {
            console.error("Erreur chargement panier :", err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const totalAmount = cart?.lignePaniers?.reduce(
        (acc, item) => acc + item.produitDTO.prix * item.quantity, 0
    ) || 0;

    const total = totalAmount + shippingCost;

    const handlePlaceOrder = async () => {
        try {
            const res = await axios.post("http://localhost:9097/commandes/add", null, {
                params: {
                    userId,
                    adresseLivraison
                }
            });
            toast.success("Commande passée avec succès !");
        } catch (err) {
            toast.error("Erreur lors de la commande");
        }
    };

    if (!cart) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-6 py-10">
            {/* COLONNE GAUCHE */}
            <div>
                <h2 className="text-2xl font-bold mb-6">Finaliser votre commande</h2>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adresse de Livraison</label>
                    <input
                        type="text"
                        value={adresseLivraison}
                        onChange={(e) => setAdresseLivraison(e.target.value)}
                        className="w-full border border-gray-300 px-4 py-2 rounded"
                        placeholder="Entrez votre adresse complète"
                    />
                </div>
            </div>

            {/* COLONNE DROITE : Your Order */}
            <div className="bg-white shadow-md p-6 rounded-md">
                <h2 className="text-xl font-semibold mb-4">Your order</h2>
                <hr className="mb-4" />

                {cart.lignePaniers.map(item => (
                    <div key={item.id} className="flex justify-between items-center mb-3">
                        <div className="flex items-center space-x-3">
                            <img src={item.produitDTO.icon} alt={item.produitDTO.name} className="w-12 h-12 object-contain" />
                            <div>
                                <p className="font-medium">{item.produitDTO.name}</p>
                                <p className="text-sm text-gray-400">× {item.quantity}</p>
                            </div>
                        </div>
                        <div className="text-teal-600 font-semibold">
                            {(item.produitDTO.prix * item.quantity).toFixed(2)} DH
                        </div>
                    </div>
                ))}

                <div className="mt-4">
                    <div className="flex justify-between py-2 text-sm">
                        <span>Subtotal</span>
                        <span>{totalAmount.toFixed(2)} DH</span>
                    </div>

                    <div className="bg-gray-50 border rounded p-4 mt-2 text-sm">
                        <p className="font-semibold mb-2">Shipping:</p>
                        <label className="block mb-1">
                            <input type="radio" name="shipping" checked={shippingCost === 35}
                                   onChange={() => setShippingCost(35)} />
                            <span className="ml-2">Autres villes: 35,00 DH</span>
                        </label>
                        <label className="block">
                            <input type="radio" name="shipping" checked={shippingCost === 20}
                                   onChange={() => setShippingCost(20)} />
                            <span className="ml-2">Casablanca: 20,00 DH</span>
                        </label>
                    </div>

                    <div className="flex justify-between mt-4 font-semibold text-lg">
                        <span>TOTAL</span>
                        <span className="text-teal-700">{total.toFixed(2)} DH</span>
                    </div>

                    <div className="bg-gray-100 p-4 mt-4 text-sm rounded">
                        <strong>Paiement Cash à la livraison</strong>
                        <p className="text-gray-600">Paiement Cash à la livraison</p>
                    </div>

                    <button
                        onClick={handlePlaceOrder}
                        className="w-full mt-5 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded font-semibold"
                    >
                        Passer la commande
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
