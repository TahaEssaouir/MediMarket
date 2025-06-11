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
            // 🔁 ÉTAPE 1 : Nettoyer toutes les anciennes données
            localStorage.clear(); // important pour éviter conflits de panier/token précédents

            // 🔐 ÉTAPE 2 : Connexion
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

            // 🛒 ÉTAPE 3 : Récupérer le panierId de cet utilisateur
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
        <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 animate-fade-in-up">
                <h2 className="text-3xl font-bold text-teal-500 text-center mb-6">Se connecter</h2>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Adresse e-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm placeholder-gray-400 transition-all duration-150"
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
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm placeholder-gray-400 transition-all duration-150"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded border-gray-300"/>
                            <span className="text-gray-600">Se souvenir de moi</span>
                        </label>
                        <a href="#" className="text-teal-600 hover:underline">Mot de passe oublié ?</a>
                    </div>

                    {error && <div className="text-red-500 text-sm">{error}</div>}

                    <button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl shadow hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                        Login
                    </button>


                    <p className="text-sm text-center text-gray-600 mt-6">
                        Vous n’avez pas de compte ?{" "}
                        <a
                            href="/register"
                            className="text-teal-600 font-semibold hover:underline hover:text-teal-700 transition"
                        >
                            Créer un compte
                        </a>
                    </p>

                </form>
            </div>
        </div>
    );
};

export default Login;
