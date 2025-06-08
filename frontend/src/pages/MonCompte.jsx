import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AccountDetails from "./AccountDetails";


const MonCompte = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("dashboard");


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get("http://localhost:9097/users/get-info", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(res.data.userGetDTO);
            } catch (err) {
                console.error("Erreur lors du chargement des informations utilisateur :", err);
                toast.error("Impossible de charger vos informations.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleBecomeVendor = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post("http://localhost:9097/vendor/request", {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success(res.data.message || "Demande envoyée !");
        } catch (err) {
            toast.error(err.response?.data?.message || "Erreur lors de l'envoi de la demande.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("panierId"); // 👈 Ajoute ceci pour vider le panier de l'ancien user
        window.location.href = "/login"; // redirection vers login
    };


    if (loading) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded shadow-md">
            <h1 className="text-3xl font-bold text-gray-500 text-center mb-6">Mon Compte</h1>
            <div className="flex gap-10">
                {/* Sidebar */}
                <div className="w-1/4 border-r pr-6">
                    <ul className="space-y-4 text-gray-700 font-medium">
                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${activeTab === 'dashboard' ? 'bg-teal-100 text-teal-800' : 'hover:bg-teal-100 text-black-600'}`}
                            onClick={() => setActiveTab("dashboard")}
                        >
                            Dashboard
                        </li>

                        <li className="text-black-600 hover:bg-teal-100 hover:text-teal-800 px-3 py-2 rounded cursor-pointer transition">
                            Orders
                        </li>
                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${activeTab === 'details' ? 'bg-teal-100 text-teal-800' : 'hover:bg-teal-100 text-black-600'}`}
                            onClick={() => setActiveTab("details")}
                        >
                            Account details
                        </li>


                        <li
                            className="text-red-500 hover:bg-red-100 hover:text-red-700 px-3 py-2 rounded cursor-pointer transition"
                            onClick={handleLogout}
                        >
                            Logout
                        </li>
                    </ul>

                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-4">
                    {activeTab === "dashboard" && user && (
                        <>
                            <p className="text-2xl">Bienvenue <strong
                                className="text-green-600 text-xl">{user.fullName}</strong></p>
                            <p>Depuis le tableau de bord de votre compte, vous pouvez consulter vos commandes récentes,
                                modifier votre mot de passe et les détails de votre compte.</p>
                            <p className="text-2xl mt-15">
                                Votre rôle : <span className="font-semibold text-green-600 text-xl">{user.role}</span>
                            </p>
                            <p>Les vendeurs peuvent vendre des produits et gérer un magasin avec un tableau de bord de
                                vendeur.</p>

                            {user.role?.toUpperCase() === "USER" && (
                                <button
                                    className="mt-4 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                                    onClick={handleBecomeVendor}
                                >
                                    Become a Vendor
                                </button>
                            )}
                        </>
                    )}

                    {activeTab === "details" && <AccountDetails/>}
                </div>


            </div>
        </div>
    );
};

export default MonCompte;