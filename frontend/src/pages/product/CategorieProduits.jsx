import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaEye, FaShoppingCart } from "react-icons/fa";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext.jsx";


const CategorieProduits = () => {
    const { nomCategorie } = useParams();
    const [produits, setProduits] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [prixMin, setPrixMin] = useState("");
    const [prixMax, setPrixMax] = useState("");
    const [disponibleOnly, setDisponibleOnly] = useState(false);
    const [searchName, setSearchName] = useState("");
    const [sortOption, setSortOption] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const produitsParPage = 8;
    const { updateCartCount } = useCart();
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        axios.get(`http://localhost:9097/categories/categorie-by-produits/${nomCategorie}`)
            .then((res) => {
                const list = res.data.categorie.produits || [];
                setProduits(list);
                setFiltered(list);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erreur chargement :", err);
                setLoading(false);
            });
    }, [nomCategorie]);

    useEffect(() => {
        let temp = [...produits];
        if (searchName) temp = temp.filter((p) => p.name.toLowerCase().includes(searchName.toLowerCase()));
        if (prixMin) temp = temp.filter((p) => p.prix >= parseFloat(prixMin));
        if (prixMax) temp = temp.filter((p) => p.prix <= parseFloat(prixMax));
        if (disponibleOnly) temp = temp.filter((p) => p.quantite > 0);

        switch (sortOption) {
            case "priceAsc": temp.sort((a, b) => a.prix - b.prix); break;
            case "priceDesc": temp.sort((a, b) => b.prix - a.prix); break;
            case "nameAZ": temp.sort((a, b) => a.name.localeCompare(b.name)); break;
            case "nameZA": temp.sort((a, b) => b.name.localeCompare(a.name)); break;
            default: break;
        }

        setFiltered(temp);
        setCurrentPage(1);
    }, [searchName, prixMin, prixMax, disponibleOnly, sortOption, produits]);

    const indexOfLast = currentPage * produitsParPage;
    const indexOfFirst = indexOfLast - produitsParPage;
    const produitsActuels = filtered.slice(indexOfFirst, indexOfLast);
    const nbPages = Math.ceil(filtered.length / produitsParPage);

    const handleAddToCart = async (productId) => {
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:9097/panierItems/item/add", null, {
                params: { productId, quantity: 1 },
                headers: { Authorization: `Bearer ${token}` },
            });
            updateCartCount();
            toast.success("Produit ajouté au panier !");
        } catch (error) {
            console.error("Erreur ajout panier:", error);
            toast.error("Erreur lors de l’ajout au panier ! Veuillez vous connecter !");
        }
    };

    if (loading) return <div className="text-center py-16 text-gray-500">Chargement...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-center text-gray-700 mb-10 uppercase">{nomCategorie}</h1>

            {/* Bouton Filtres mobile */}
            <div className="md:hidden flex justify-center mb-6">
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition"
                >
                    {showFilters ? "Masquer les filtres" : "Afficher les filtres"}
                </button>
            </div>

            {(showFilters || window.innerWidth >= 768) && (
                <div className="mb-10 bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-6xl mx-auto">
                    <h2 className="text-xl font-semibold text-gray-700 mb-6 flex items-center gap-2">
                        <span role="img" aria-label="search">🔍</span> Filtres
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-600">Nom du produit</label>
                            <input
                                type="text"
                                value={searchName}
                                onChange={(e) => setSearchName(e.target.value)}
                                placeholder="Rechercher..."
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-600">Prix min (DH)</label>
                            <input
                                type="number"
                                value={prixMin}
                                onChange={(e) => setPrixMin(e.target.value)}
                                placeholder="0"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-600">Prix max (DH)</label>
                            <input
                                type="number"
                                value={prixMax}
                                onChange={(e) => setPrixMax(e.target.value)}
                                placeholder="1000"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Produits */}
            {produitsActuels.length === 0 ? (
                <p className="text-center text-gray-500 text-lg">Aucun produit trouvé.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                    {produitsActuels.map((prod) => (
                        <div key={prod.id} className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
                            <div className="relative">
                                <img src={prod.icon} alt={prod.name} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" />
                                <div className="absolute inset-0 flex items-center justify-center bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    <Link to={`/products/${prod.id}`} className="z-20">
                                        <div className="bg-white p-3 rounded-full shadow hover:scale-110 transition">
                                            <FaEye className="text-teal-600 text-xl" />
                                        </div>
                                    </Link>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-md font-semibold text-gray-800">{prod.name}</h3>
                                <p className="text-teal-500 font-bold text-sm mt-1">{prod.prix} DH</p>
                                <p className="text-sm text-gray-600 line-clamp-3 h-[60px] overflow-hidden">{prod.description}</p>
                                <p className="text-green-600 font-semibold text-xs mt-2">
                                    {prod.quantite > 0 ? "IN STOCK" : "Rupture"}
                                </p>
                                <ul className="text-xs text-gray-600 mt-2 space-y-1">
                                    <li>✓ LIVRAISON PARTOUT AU MAROC</li>
                                    <li>✓ FLEXIBILITÉ DE PAIEMENT</li>
                                    <li>✓ PAIEMENT CASH À LA LIVRAISON</li>
                                </ul>
                                <button
                                    onClick={() => handleAddToCart(prod.id)}
                                    className="group mt-4 w-full bg-teal-400 hover:bg-green-400 text-white py-2 rounded text-sm flex items-center justify-center space-x-2 transition-all duration-300"
                                >
                                    <span>Ajouter au panier</span>
                                    <FaShoppingCart className="opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition duration-300" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {nbPages > 1 && (
                <div className="flex justify-center mt-10 space-x-2">
                    {Array.from({ length: nbPages }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`w-9 h-9 rounded-full text-sm font-medium border ${
                                currentPage === i + 1 ? "bg-teal-500 text-white border-teal-500" : "text-gray-600 bg-white hover:bg-teal-100 border-gray-300"
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategorieProduits;
