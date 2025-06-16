import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AvisClients = ({ produitId }) => {
    const [avisList, setAvisList] = useState([]);
    const [note, setNote] = useState(5);
    const [commentaire, setCommentaire] = useState("");
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            setUserId(payload.id);
        }
    }, []);

    const fetchAvis = async () => {
        try {
            const res = await axios.get(`http://localhost:9097/avis/produit/${produitId}`);
            setAvisList(res.data || []);
        } catch (err) {
            console.error("Erreur chargement avis :", err);
        }
    };

    useEffect(() => {
        if (produitId) fetchAvis();
    }, [produitId]);

    const handleSubmitAvis = async (e) => {
        e.preventDefault();
        if (!userId) return toast.error("Veuillez vous connecter pour laisser un avis.");

        try {
            await axios.post(`http://localhost:9097/avis/add/${userId}/${produitId}`, null, {
                params: { note, commentaire }
            });
            toast.success("Avis envoyé !");
            setCommentaire("");
            setNote(5);
            fetchAvis();
        } catch (err) {
            toast.error("Erreur lors de l'envoi de l'avis.");
        }
    };

    return (
        <div className="mt-16">


            {/* Liste des avis */}
            <div className="space-y-6 mb-10">
                {avisList.length > 0 ? (
                    avisList.map((avis) => (
                        <div key={avis.id} className="border rounded-md p-4 bg-white shadow-sm">
                            <div className="flex justify-between items-center mb-1">
                                <p className="text-sm text-teal-700 font-medium">
                                  Mr  {avis.userGetDTO?.fullName || "Utilisateur"}
                                </p>
                                <span className="text-xs text-gray-400">{new Date(avis.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-yellow-500 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className={i < avis.note ? "text-yellow-400" : "text-gray-300"} />
                                ))}
                                <span className="ml-2 text-gray-500">({avis.note}/5)</span>
                            </div>
                            <p className="text-sm text-gray-700 mb-6">"{avis.commentaire}"</p>
                        </div>
                    ))
                ) : (
                    <p className="bg-red-100 text-teal-600 text-sm px-4 py-1 inline-block rounded">
                      Il n'y a pas encore d'avis.
                    </p>

                )}
            </div>

            {/* Formulaire d'avis */}
            <form onSubmit={handleSubmitAvis} className="bg-gray-50 p-6 rounded shadow-sm border">
                <h2 className="text-2xl font-bold text-gray-800 mb-6"> Avis Clients</h2>
                <p  className="block text-sm font-medium text-gray-600 mb-7 ml-4" >Laissez un avis</p>

                <div className="mb-4 ml-4">
                    <label htmlFor="note" className="block text-sm font-medium text-gray-600 mb-1 ">Note</label>
                    <select
                        id="note"
                        value={note}
                        onChange={(e) => setNote(Number(e.target.value))}
                        className="border border-gray-300 rounded px-3 py-1 w-24"
                        required
                    >
                        {[1, 2, 3, 4, 5].map(n => (
                            <option key={n} value={n}>{n} ★</option>
                        ))}
                    </select>
                </div>

                <div className="mb-4 ml-4">
                    <label htmlFor="commentaire"
                           className="block text-sm font-medium text-gray-600 mb-1">Commentaire</label>
                    <textarea
                        id="commentaire"
                        value={commentaire}
                        onChange={(e) => setCommentaire(e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                        rows="4"
                        placeholder="Partagez votre expérience avec ce produit..."
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded transition text-sm font-semibold ml-4"
                >
                    Soumettre
                </button>
            </form>
        </div>
    );
};

export default AvisClients;
