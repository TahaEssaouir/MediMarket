import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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
        <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-10">
                <h2 className="text-3xl font-bold text-center text-teal-600 mb-6 tracking-tight">Créer un compte</h2>

                <form onSubmit={handleRegister} className="space-y-5">
                    {/* NOM */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-2 bg-white bg-opacity-70 border border-gray-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-400"
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    {/* EMAIL */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Adresse e-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-white bg-opacity-70 border border-gray-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-400"
                            placeholder="exemple@domaine.com"
                            required
                        />
                    </div>

                    {/* TELEPHONE */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                        <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-2 bg-white bg-opacity-70 border border-gray-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-400"
                            placeholder="06 00 00 00 00"
                            required
                        />
                    </div>

                    {/* MOT DE PASSE */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-white bg-opacity-70 border border-gray-300 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-400"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {/* ERREURS / SUCCÈS */}
                    {error && <div className="text-red-500 text-sm">{error}</div>}
                    {success && <div className="text-green-600 text-sm">{success}</div>}

                    {/* BOUTON */}
                    <button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl shadow hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                        S’inscrire
                    </button>

                    {/* LIEN VERS LOGIN */}
                    <p className="text-sm text-center text-gray-600 mt-5">
                        Vous avez déjà un compte ?{" "}
                        <a href="/login" className="text-teal-600 font-semibold hover:underline hover:text-teal-700 transition">
                            Se connecter
                        </a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
