import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:9097/auth/register", {
                fullName,
                email,
                phone,
                password,
            });

            if (res.data?.registerUserDto) {
                const loginRes = await axios.post("http://localhost:9097/auth/login", {
                    email,
                    password,
                });

                const { token, role } = loginRes.data;
                localStorage.setItem("token", token);
                localStorage.setItem("role", role);

                const payload = JSON.parse(atob(token.split('.')[1]));
                const userId = payload.id;
                localStorage.setItem("userId", userId);

                try {
                    const cartRes = await axios.get(`http://localhost:9097/carts/user/${userId}/my-cart-id`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    const panierId = cartRes.data.data;
                    localStorage.setItem("panierId", panierId);
                } catch (error) {
                    console.error("Erreur récupération panier :", error);
                }

                toast.success("Inscription réussie !");
                setTimeout(() => window.location.href = "/", 1000);
            } else {
                setError(res.data.message || "Une erreur s’est produite.");
            }
        } catch (err) {
            console.error("Erreur inscription :", err);
            setError("Erreur lors de l’inscription.");
        }
    };

    return (
        <div className="min-h-[600px] flex flex-col md:flex-row bg-gradient-to-br from-teal-50 to-green-100">
            {/* Colonne gauche - image */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-6">
                <div className="text-center space-y-4 max-w-md">
                    <img
                        src="/imageLogin.png"
                        alt="Inscription MediMarket"
                        className="w-full rounded-2xl shadow-lg"
                    />
                    <h1 className="text-3xl font-bold text-teal-700">Rejoignez MediMarket</h1>
                    <p className="text-gray-700 text-sm">
                        Créez un compte et accédez à tous nos produits médicaux professionnels.
                    </p>
                </div>
            </div>

            {/* Colonne droite - formulaire */}
            <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-6">
                    <h2 className="text-3xl font-bold text-center text-teal-600">Créer un compte</h2>

                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse e-mail</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                                placeholder="exemple@domaine.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                                placeholder="06 00 00 00 00"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-3 rounded-xl shadow-md transition hover:-translate-y-0.5"
                        >
                            S’inscrire
                        </button>

                        <p className="text-sm text-center text-gray-600">
                            Vous avez déjà un compte ?{" "}
                            <a href="/login" className="text-teal-600 font-semibold hover:underline">
                                Se connecter
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
