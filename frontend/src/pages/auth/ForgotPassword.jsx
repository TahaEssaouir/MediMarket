import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:9097/auth/forgot-password`, null, {
                params: { email }
            });
            toast.success("Lien de réinitialisation envoyé à votre adresse e-mail !");
        } catch (err) {
            toast.error("Adresse e-mail introuvable !");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-green-100">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
                <h2 className="text-2xl font-bold text-teal-600 text-center mb-6">Mot de passe oublié</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Entrez votre email"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white font-bold rounded-lg hover:from-teal-600 hover:to-green-600"
                    >
                        Envoyer le lien
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
