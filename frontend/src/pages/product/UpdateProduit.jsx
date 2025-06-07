import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const UpdateProduit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        name: '',
        description: '',
        quantite: '',
        prix: '',
    });
    const [icon, setIcon] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:9097/produits/get-by-id/${id}`);
                const p = res.data.produit;
                setProduct({
                    name: p.name,
                    description: p.description,
                    quantite: p.quantite,
                    prix: p.prix
                });
            } catch (err) {
                toast.error("Erreur de chargement du produit");
            }
        };
        fetchProduct();
    }, [id]);

    const handleChange = e => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('description', product.description);
        formData.append('prix', product.prix);
        formData.append('quantite', product.quantite);
        if (icon) formData.append('icon', icon);

        try {
            await axios.put(`http://localhost:9097/produits/update/${id}`, formData);
            toast.success("Produit mis à jour !");
            navigate("/mon-compte");
        } catch (err) {
            toast.error("Erreur lors de la mise à jour");
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-10 px-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-teal-700 text-center">Modifier Produit</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="name" value={product.name} onChange={handleChange} placeholder="Nom" className="w-full px-4 py-2 border rounded" required />
                <textarea name="description" value={product.description} onChange={handleChange} placeholder="Description" className="w-full px-4 py-2 border rounded" required />
                <input type="number" name="prix" value={product.prix} onChange={handleChange} placeholder="Prix" className="w-full px-4 py-2 border rounded" required />
                <input type="number" name="quantite" value={product.quantite} onChange={handleChange} placeholder="Quantité" className="w-full px-4 py-2 border rounded" required />
                <input type="file" onChange={(e) => setIcon(e.target.files[0])} className="w-full" />
                <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded">Mettre à jour</button>
            </form>
        </div>
    );
};

export default UpdateProduit;
