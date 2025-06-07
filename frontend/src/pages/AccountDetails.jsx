
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AccountDetails = () => {
    const [user, setUser] = useState({ fullName: "", email: "", phone: "" });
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
        try {
            const res = await axios.put(
                `http://localhost:9097/users/update/${userId}`,
                null,
                {
                    params: {
                        fullName: user.fullName,
                        email: user.email,
                        phone: user.phone,
                    },
                }
            );
            toast.success("Informations mises à jour , Tu doit Refaire LogIn !!!");
        } catch (err) {
            toast.error("Erreur mise à jour utilisateur");
        }
    };

    if (loading) return <p className="text-center py-10">Chargement...</p>;

    return (
        <div className="max-w-2xl mx-auto py-10 px-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6 text-teal-600 text-center">Détails du compte</h2>
            <form onSubmit={handleUpdate} className="space-y-5">
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Nom complet</label>
                    <input
                        type="text"
                        value={user.fullName}
                        onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Email</label>
                    <input
                        type="email"
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Téléphone</label>
                    <input
                        type="text"
                        value={user.phone}
                        onChange={(e) => setUser({ ...user, phone: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition"
                >
                    Mettre à jour
                </button>
            </form>
        </div>
    );
};

export default AccountDetails;
