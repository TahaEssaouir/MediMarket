import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MonCompte = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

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
        localStorage.clear();
        window.location.href = "/login";
    };

    if (loading) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded shadow-md">
            <h1 className="text-3xl font-bold text-gray-500 text-center mb-6">Mon Compte</h1>
            <div className="flex gap-10">
                {/* Sidebar */}
                <div className="w-1/4 border-r pr-6">
                    <ul className="space-y-4 text-gray-700 font-medium">
                        <li className="text-teal-600 hover:bg-teal-100 hover:text-teal-800 px-3 py-2 rounded cursor-pointer transition">
                            Dashboard
                        </li>
                        <li className="hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded cursor-pointer transition">
                            Orders
                        </li>
                        <li className="hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded cursor-pointer transition">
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
                <div className="flex-1  space-y-4">
                    <p>
                        Bienvenue <strong className="text-green-600"> {user.fullName}</strong>
                    </p>
                    <p>
                        Votre rôle : <span className="font-semibold text-green-600">{user.role}</span>
                    </p>

                    {/* Become a Vendor Button */}
                    {user.role?.toUpperCase() === "USER" && (
                        <button
                            className="mt-4 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                            onClick={handleBecomeVendor}
                        >
                            Become a Vendor
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MonCompte;
