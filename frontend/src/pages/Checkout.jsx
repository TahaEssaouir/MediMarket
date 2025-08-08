import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Checkout = () => {
    const [adresseLivraison, setAdresseLivraison] = useState("");
    const [shippingCost, setShippingCost] = useState(35);
    const [cart, setCart] = useState(null);
    const [adresseError, setAdresseError] = useState(false);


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
        const storedShipping = localStorage.getItem("shippingCost");
        if (storedShipping) {
            setShippingCost(Number(storedShipping)); // 👈 récupérer depuis localStorage
        }
    }, []);


    const totalAmount = cart?.lignePaniers?.reduce(
        (acc, item) => acc + item.produitDTO.prix * item.quantity, 0
    ) || 0;

    const total = totalAmount + shippingCost;

    const handlePlaceOrder = async () => {
        if (!adresseLivraison.trim()) {
            setAdresseError(true);
            toast.error("Veuillez saisir votre adresse de livraison.");
            return;
        }

        setAdresseError(false); // reset error si valide

        try {
            const res = await axios.post("http://localhost:9097/commandes/add", null, {
                params: { userId, adresseLivraison, shippingCost }
            });
            toast.success("Commande passée avec succès !");
        } catch (err) {
            toast.error("Erreur lors de la commande");
        }
    };


    if (!cart) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-12">
            {/* ⬅️ COLONNE GAUCHE - Formulaire Adresse */}
            <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">🚚 Livraison</h2>

                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Adresse de Livraison
                    </label>
                    <textarea
                        rows={4}
                        value={adresseLivraison}
                        onChange={(e) => setAdresseLivraison(e.target.value)}
                        className={`w-full border px-4 py-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                            adresseError ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Rue, Lot, N° appartement, Ville..."
                    />
                    {adresseError && (
                        <p className="text-red-500 text-sm mt-1">Ce champ est requis.</p>
                    )}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded text-sm">
                    ⚠️ Assurez-vous que l’adresse est complète et précise pour éviter les retards de livraison.
                </div>
            </div>

            {/* ➡️ COLONNE DROITE - Récapitulatif */}
            <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-gray-200 ring-1 ring-teal-100 flex flex-col min-h-[400px]">
                <h2 className="text-2xl font-semibold text-gray-700 mb-5">🛒 Récapitulatif</h2>

                {cart.lignePaniers.map(item => (
                    <div key={item.id} className="flex justify-between items-center mb-5">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-xl overflow-hidden border shadow-sm bg-white p-1">
                                <img
                                    src={item.produitDTO.icon}
                                    alt={item.produitDTO.name}
                                    className="w-full h-full  object-contain transition-transform duration-300 hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col">
                                <p className="font-semibold text-gray-800 text-sm">{item.produitDTO.name}</p>
                                <p className="text-xs  text-green-600">Quantité : {item.quantity}</p>
                            </div>
                        </div>
                        <div className="text-teal-600 font-semibold text-sm">
                            {(item.produitDTO.prix * item.quantity).toFixed(2)} DH
                        </div>
                    </div>

                ))}

                <hr className="my-4"/>

                <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex justify-between">
                        <span>Sous-total</span>
                        <span className="font-bold text-gray-800">{totalAmount.toFixed(2)} DH</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Livraison</span>
                        <span className="font-bold text-gray-800">{shippingCost} DH</span>
                    </div>
                </div>

                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-sm space-y-2 shadow-sm">
                    <p className="font-semibold text-teal-800">Options de livraison</p>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="shipping"
                            checked={shippingCost === 35}
                            onChange={() => {
                                setShippingCost(35);
                                localStorage.setItem("shippingCost", 35);
                            }}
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
                            onChange={() => {
                                setShippingCost(20);
                                localStorage.setItem("shippingCost", 20);
                            }}
                            className="text-teal-600"
                        />
                        <span className="ml-2">Casablanca <span
                            className="font-medium text-gray-700">20 DH</span></span>
                    </label>

                </div>

                <div className="flex justify-between text-lg font-bold text-gray-800 mt-6">
                    <span>Total à payer</span>
                    <span className="text-teal-600">{total.toFixed(2)} DH</span>
                </div>

                <div className="bg-green-50 text-sm text-green-700 px-4 py-3 rounded mt-4">
                    💵 Paiement à la livraison
                </div>

                <button
                    onClick={handlePlaceOrder}
                    className="mt-6 w-full bg-teal-400 hover:bg-green-400 text-white py-3 rounded-lg font-semibold shadow transition duration-200"
                >
                    🧾 Passer la commande
                </button>
            </div>
        </div>
    );

};

export default Checkout;
