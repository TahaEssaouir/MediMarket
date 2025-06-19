import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [token, setToken] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const t = searchParams.get('token');
        if (t) {
            setToken(t);
        } else {
            toast.error('Token invalide ou manquant');
            navigate('/');
        }
    }, [searchParams, navigate]);

    const handleReset = async (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            toast.error("Les mots de passe ne correspondent pas.");
            return;
        }

        try {
            await axios.post(`http://localhost:9097/auth/reset-password`, null, {
                params: { token, newPassword },
            });

            toast.success("Mot de passe réinitialisé avec succès !");
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            toast.error("Erreur : token invalide ou expiré.");
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-green-100">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
                <h2 className="text-2xl font-bold text-teal-600 text-center mb-6">Réinitialiser le mot de passe</h2>
                <form onSubmit={handleReset} className="space-y-4">
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Nouveau mot de passe"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
                        required
                    />
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirmer le mot de passe"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white font-bold rounded-lg hover:from-teal-600 hover:to-green-600"
                    >
                        Réinitialiser
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
