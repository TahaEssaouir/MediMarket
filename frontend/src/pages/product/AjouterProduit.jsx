import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AjouterProduit = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [quantite, setQuantite] = useState('');
    const [prix, setPrix] = useState('');
    const [icon, setIcon] = useState(null);
    const [categories, setCategories] = useState([]);
    const [categorieId, setCategorieId] = useState('');

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        console.log("userId localStorage:", userId);
        console.log("token payload:", JSON.parse(atob(token.split('.')[1])));
    }, []);


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get('http://localhost:9097/categories/all');

                // 👉 Ces deux lignes doivent être ici :
                setCategories(res.data.categorieList || []);
                console.log("Catégories chargées :", res.data);

            } catch (err) {
                console.error("Erreur chargement catégories", err);
            }
        };

        fetchCategories();
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userId || userId === "undefined") {
            toast.error("L'utilisateur n'est pas connecté.");
            return;
        }


        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('quantite', quantite);
        formData.append('prix', prix);
        formData.append('icon', icon);

        try {
            await axios.post(
                `http://localhost:9097/produits/add/${userId}/${categorieId}`,
                formData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            toast.success("Produit ajouté avec succès !");
            setName('');
            setDescription('');
            setQuantite('');
            setPrix('');
            setIcon(null);
            setCategorieId('');
        } catch (err) {
            console.error("Erreur ajout produit", err);
            toast.error("Erreur lors de l'ajout du produit");
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-10 px-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-center text-teal-700">Ajouter un nouveau produit</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Nom du produit</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                        placeholder="Entrez le nom"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 resize-none focus:ring-2 focus:ring-teal-500 outline-none"
                        placeholder="Décrivez le produit"
                    />
                </div>

                <div className="flex gap-4">
                    <div className="w-1/2">
                        <label className="block text-gray-700 font-medium mb-1">Quantité</label>
                        <input
                            type="number"
                            value={quantite}
                            onChange={(e) => setQuantite(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="Ex : 5"
                        />
                    </div>
                    <div className="w-1/2">
                        <label className="block text-gray-700 font-medium mb-1">Prix (DH)</label>
                        <input
                            type="number"
                            step="0.01"
                            value={prix}
                            onChange={(e) => setPrix(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="Ex : 250"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Catégorie</label>

                    <div className="relative">
                        <select
                            value={categorieId}
                            onChange={(e) => setCategorieId(e.target.value)}
                            required
                            className="appearance-none w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-teal-500 outline-none bg-white text-gray-800"
                        >
                            <option value="" disabled>-- Choisir une catégorie --</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.nomCategorie}</option>
                            ))}
                        </select>

                        {/* Flèche SVG */}
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <svg
                                className="w-5 h-5 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </div>
                    </div>
                </div>


                <div>
                    <label className="block text-gray-700 font-medium mb-1">Image du produit</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setIcon(e.target.files[0])}
                        required
                        className="w-full file:border-0 file:rounded-lg file:px-4 file:py-2 file:bg-teal-500 file:text-white file:cursor-pointer"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-teal-400 hover:bg-green-400 text-white font-semibold py-3 rounded-lg transition"
                >
                    Ajouter le produit
                </button>
            </form>
        </div>
    );
};

export default AjouterProduit;
