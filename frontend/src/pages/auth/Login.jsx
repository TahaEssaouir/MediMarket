import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            localStorage.clear();

            const res = await axios.post("http://localhost:9097/auth/login", {
                email,
                password,
            });

            const { token, role } = res.data;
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

            toast.success("Connexion réussie !");
            setTimeout(() => {
                window.location.href = "/";
            }, 1000);
        } catch (err) {
            console.error("Erreur login :", err);
            toast.error("Email ou mot de passe invalide.");
        }
    };

    return (
        <div className="min-h-[600px] flex flex-col md:flex-row bg-gradient-to-br from-teal-50 to-green-100">
            {/* IMAGE - visible partout */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-6">
                <div className="text-center space-y-4 max-w-md">
                    <img
                        src="/imageLogin.png"
                        alt="Connexion MediMarket"
                        className="w-full rounded-2xl shadow-lg"
                    />
                    <h1 className="text-3xl font-bold text-teal-700">Bienvenue sur MediMarket</h1>
                    <p className="text-gray-700 text-sm">
                        Achetez et gérez vos produits médicaux en toute confiance.
                    </p>
                </div>
            </div>

            {/* FORMULAIRE */}
            <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-6">
                    <h2 className="text-3xl font-bold text-center text-teal-600">Se connecter</h2>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse e-mail</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none shadow-sm"
                                placeholder="exemple@domaine.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none shadow-sm"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded border-gray-300" />
                                <span className="text-gray-600">Se souvenir de moi</span>
                            </label>
                            <a href="/forgot-password" className="text-teal-600 hover:underline">
                                Mot de passe oublié ?
                            </a>
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-3 rounded-xl shadow-md transition hover:-translate-y-0.5"                        >
                            Connexion
                        </button>

                        <p className="text-sm text-center text-gray-600">
                            Pas encore inscrit ?{" "}
                            <a href="/register" className="text-teal-600 font-semibold hover:underline">
                                Créer un compte
                            </a>
                        </p>
                    </form>
                </div>
            </div>

        </div>
    );
};

export default Login;
