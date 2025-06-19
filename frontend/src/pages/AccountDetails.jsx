import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUserEdit } from "react-icons/fa";

const AccountDetails = () => {
    const [user, setUser] = useState({
        fullName: "",
        email: "",
        phone: "",
        oldPassword: "",  // ➕ AJOUT
        password: "",
        confirmPassword: ""
    });
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get("http://localhost:9097/users/get-info", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUser(res.data.userGetDTO);
            } catch (err) {
                toast.error("Erreur chargement utilisateur");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (user.password && user.password !== user.confirmPassword) {
            toast.error("Les mots de passe ne correspondent pas");
            return;
        }

        try {
            await axios.put(`http://localhost:9097/users/update/${userId}`, null, {
                params: {
                    fullName: user.fullName,
                    email: user.email,
                    phone: user.phone,
                    password: user.password,
                    oldPassword: user.oldPassword  // ➕ AJOUT
                },
                headers: { Authorization: `Bearer ${token}` }
            });

            toast.success("Informations mises à jour. Déconnexion dans 3 secondes...");

            // Déconnexion automatique après 3 secondes
            setTimeout(() => {
                localStorage.removeItem("token");
                localStorage.removeItem("userId");
                window.location.href = "/login"; // redirige vers login
            }, 3000);
        } catch (err) {
            toast.error("Erreur mise à jour utilisateur");
        }
    };


    if (loading) return <p className="text-center py-10">Chargement...</p>;

    return (
        <div className="max-w-2xl mx-auto py-10 px-6 bg-white rounded-3xl shadow-xl border border-gray-100">
            <div className="flex items-center justify-center mb-6">
                <FaUserEdit className="text-teal-600 text-3xl mr-2" />
                <h2 className="text-3xl font-bold text-teal-700">Modifier Mes Informations</h2>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Nom complet</label>
                    <input
                        type="text"
                        value={user.fullName}
                        onChange={(e) => setUser({...user, fullName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="Votre nom complet"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Adresse email</label>
                    <input
                        type="email"
                        value={user.email}
                        onChange={(e) => setUser({...user, email: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="exemple@email.com"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Téléphone</label>
                    <input
                        type="tel"
                        value={user.phone}
                        onChange={(e) => setUser({...user, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="06 00 00 00 00"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Mot de passe actuel</label>
                    <input
                        type="password"
                        value={user.oldPassword}
                        onChange={(e) => setUser({...user, oldPassword: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="********"
                        required
                    />
                </div>


                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Nouveau mot de passe</label>
                    <input
                        type="password"
                        value={user.password}
                        onChange={(e) => setUser({...user, password: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="********"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Confirmer le mot de passe</label>
                    <input
                        type="password"
                        value={user.confirmPassword}
                        onChange={(e) => setUser({...user, confirmPassword: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="********"
                    />
                </div>


                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-3 rounded-lg shadow-md transition"
                >
                    Enregistrer les modifications
                </button>
            </form>
        </div>
    );
};

export default AccountDetails;
