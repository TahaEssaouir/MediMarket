import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AccountDetails from "./AccountDetails";
import {exportToPDF} from "../utils/exportToPDF.js";


const MonCompte = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("dashboard");

    //pour filter
    const [searchId, setSearchId] = useState("");
    const [searchDate, setSearchDate] = useState("");


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get("http://localhost:9097/users/get-info", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(res.data.userGetDTO);
            } catch (err) {
                console.error("Erreur lors du chargement des informations utilisateur :", err);
                toast.error("Veuillez vous connecter ! ");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleBecomeVendor = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post("http://localhost:9097/vendor/request", {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success(res.data.message || "Demande envoyée !");
        } catch (err) {
            toast.error(err.response?.data?.message || "Vous avez déjà soumis une demande !");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("panierId"); // 👈 Ajoute ceci pour vider le panier de l'ancien user
        window.location.href = "/login"; // redirection vers login
    };

   //filter
    const [orders, setOrders] = useState([]);
    const filteredOrders = orders.filter(order => {
        const matchId = searchId ? order.id.toString().includes(searchId) : true;
        const matchDate = searchDate ? order.orderDate === searchDate : true;
        return matchId && matchDate;
    });

    //afficher les commande par le user
    useEffect(() => {
        const fetchOrders = async () => {
            const userId = localStorage.getItem("userId");
            const token = localStorage.getItem("token");
            try {
                const res = await axios.get(`http://localhost:9097/commandes/${userId}/orders`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrders(res.data.data);
            } catch (err) {
                toast.error("Erreur chargement commandes");
                console.error(err);
            }
        };

        if (activeTab === "orders") {
            fetchOrders();
        }
    }, [activeTab]);


    //pour afficher les info user
    const [userFull, setUserFull] = useState(null);

    useEffect(() => {
        const fetchUserFullInfo = async () => {
            const userId = localStorage.getItem("userId");
            const token = localStorage.getItem("token");
            try {
                const res = await axios.get(`http://localhost:9097/users/get-by-id/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUserFull(res.data.userGetDTO);
            } catch (err) {
                toast.error("Erreur chargement info utilisateur");
                console.error(err);
            }
        };

        if (activeTab === "orders") {
            fetchUserFullInfo();
        }
    }, [activeTab]);


    const generateInvoicePDF = (order, userFull) => {
        const doc = new jsPDF();

        // Titre
        doc.setFontSize(18);
        doc.text(`Facture - Commande #${order.id}`, 14, 20);

        // Infos utilisateur
        doc.setFontSize(12);
        doc.text(`Client : ${userFull.fullName}`, 14, 30);
        doc.text(`Email : ${userFull.email}`, 14, 37);
        doc.text(`ID Client : ${userFull.id}`, 14, 44);

        // Infos commande
        doc.text(`Date : ${order.orderDate}`, 14, 51);
        doc.text(`Statut : ${order.statut}`, 14, 58);
        doc.text(`Adresse : ${order.adresseLivraison}`, 14, 65);

        // Articles
        const items = order.ligneCommandes?.map((item) => [
            item.produit.name,
            item.quantite,
            item.price.toFixed(2),
            (item.price * item.quantite).toFixed(2),
        ]) || [];

        doc.autoTable({
            startY: 75,
            head: [["Produit", "Quantité", "Prix Unitaire", "Total"]],
            body: items,
        });

        // Total
        const finalY = doc.lastAutoTable.finalY || 90;
        doc.setFontSize(14);
        doc.text(`Montant total : ${order.totalAmount.toFixed(2)} DH`, 14, finalY + 10);

        doc.save(`facture_commande_${order.id}.pdf`);
    };


    //Pagination
    const commandesParPage = 5;
    const [pageActuelle, setPageActuelle] = useState(1);
    const indexDerniereCommande = pageActuelle * commandesParPage;
    const indexPremiereCommande = indexDerniereCommande - commandesParPage;
    const commandesAffichees = filteredOrders.slice(indexPremiereCommande, indexDerniereCommande);
    const nombrePages = Math.ceil(filteredOrders.length / commandesParPage);


    const handleSendInvoice = async (commandeId) => {
        const token = localStorage.getItem("token");

        try {
            const res = await axios.post(
                `http://localhost:9097/mail/send-invoice/${commandeId}`,
                {}, // pas besoin de body
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            toast.success(res.data); // "Facture envoyée à user@example.com"
        } catch (err) {
            console.error("Erreur envoi facture par mail", err);
            toast.error("Échec de l'envoi de la facture par mail.");
        }
    };



    if (loading) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded shadow-md">
            {/* <h1 className="text-3xl font-bold text-gray-500 text-center mb-6">Mon Compte</h1>*/}
            <div className="flex gap-10">
                {/* Sidebar */}
                <div className="w-1/4 border-r pr-6">
                    <ul className="space-y-4 text-gray-700 font-medium">
                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${activeTab === 'dashboard' ? 'bg-teal-100 text-teal-800' : 'hover:bg-teal-100 text-black-600'}`}
                            onClick={() => setActiveTab("dashboard")}
                        >
                            Dashboard
                        </li>

                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${activeTab === 'orders' ? 'bg-teal-100 text-teal-800' : 'hover:bg-teal-100 text-black-600'}`}
                            onClick={() => setActiveTab("orders")}
                        >
                            Mes commandes
                        </li>


                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${activeTab === 'details' ? 'bg-teal-100 text-teal-800' : 'hover:bg-teal-100 text-black-600'}`}
                            onClick={() => setActiveTab("details")}
                        >
                            Account details
                        </li>


                        <li
                            className="text-red-500 hover:bg-red-100 hover:text-red-700 px-3 py-2 rounded cursor-pointer transition"
                            onClick={handleLogout}
                        >
                            Logout
                        </li>
                    </ul>

                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-4">

                    {activeTab === "dashboard" && user && (
                        <>
                        <p className="text-2xl">Bienvenue <strong
                                className="text-green-600 text-xl">{user.fullName}</strong></p>
                            <p>Depuis le tableau de bord de votre compte, vous pouvez consulter vos commandes récentes,
                                modifier votre mot de passe et les détails de votre compte.</p>
                            <p className="text-2xl mt-15">
                                Votre rôle : <span className="font-semibold text-green-600 text-xl">{user.role}</span>
                            </p>
                            <p>Les vendeurs peuvent vendre des produits et gérer un magasin avec un tableau de bord de
                                vendeur.</p>

                            {user.role?.toUpperCase() === "USER" && (
                                <button
                                    className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-3 rounded-lg shadow-md transition"
                                    onClick={handleBecomeVendor}
                                >
                                    Devenir Vendeur
                                </button>
                            )}
                        </>
                    )}

                    {/* Commande */}
                    {activeTab === "orders" && (
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Colonne 1 - Liste des commandes avec pagination */}
                            <div className="md:col-span-2 space-y-6">
                                <h2 className="text-2xl font-bold text-teal-700 mb-4">📦 Mes commandes</h2>

                                {/* 🔍 Filtres */}
                                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                                    <input
                                        type="text"
                                        placeholder="🔍 Rechercher par ID de commande"
                                        className="px-4 py-2 border rounded w-full sm:w-1/2 focus:ring-2 focus:ring-teal-500"
                                        onChange={(e) => setSearchId(e.target.value)}
                                    />
                                    <input
                                        type="date"
                                        className="px-4 py-2 border rounded w-full sm:w-1/2 focus:ring-2 focus:ring-teal-500"
                                        onChange={(e) => setSearchDate(e.target.value)}
                                    />
                                </div>

                                {filteredOrders.length === 0 ? (
                                    <div className="bg-red-100 text-teal-700 px-4 py-2 rounded-md w-fit font-medium">Il n'y a pas encore de critiques.</div>
                                ) : (
                                    commandesAffichees.map((order) => (
                                        <div
                                            key={order.id}
                                            className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300 relative"
                                        >
                                            {/* ✅ ID au centre */}
                                            <div className="flex justify-center mb-2">
                                                <div
                                                    className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-1 rounded-full shadow-sm">
                                                    ID Commande #{order.id}
                                                </div>
                                            </div>

                                            {/* ✅ Ligne date + statut */}
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="text-md font-semibold text-gray-700">
                                                    📅 {order.orderDate}
                                                </h4>

                                                <span
                                                    className={`text-xs font-bold px-3 py-1 rounded-full border
                                                      ${
                                                        order.statut === "EN_ATTENTE"
                                                            ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                                                            : order.statut === "PAYE"
                                                                ? "bg-green-100 text-green-800 border-green-300"
                                                                : order.statut === "EXPEDIE"
                                                                    ? "bg-blue-100 text-blue-800 border-blue-300"
                                                                    : order.statut === "LIVRE"
                                                                        ? "bg-teal-100 text-green-800 border-teal-300"
                                                                        : order.statut === "ANNULE"
                                                                            ? "bg-red-100 text-red-800 border-red-300"
                                                                            : "bg-gray-100 text-gray-600 border-gray-300"
                                                    }`}
                                                >
                                                  {order.statut}
                                                </span>
                                            </div>

                                            {/* ✅ Détails */}
                                            <div
                                                className="bg-white/60 backdrop-blur-md border border-gray-200 rounded-xl p-4 shadow-inner space-y-2 mt-4">
                                                <div className="flex justify-between items-center">
                                                    <span
                                                        className="text-sm text-gray-600 font-medium">💰 Sous-total :</span>
                                                    <span
                                                        className="bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full shadow-sm">
                                                      {order.totalAmount.toFixed(2)} DH
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span
                                                        className="text-sm text-gray-600 font-medium">🚚 Livraison :</span>
                                                    <span
                                                        className="bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full shadow-sm">
                                                      {(order.fraisLivraison || 0).toFixed(2)} DH
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center border-t pt-2 mt-2">
                                                    <span
                                                        className="text-base font-bold text-gray-800">✅ Total TTC :</span>
                                                    <span
                                                        className="bg-green-100 text-green-700 font-bold px-4 py-1 rounded-full shadow">
                                                      {(order.totalAmount + (order.fraisLivraison || 0)).toFixed(2)} DH
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Ligne de séparation intermittente */}
                                            <div className="flex items-center justify-center my-6">
                                                <div className="flex-grow border-t border-dashed border-green-500"></div>
                                                <span className="mx-4 text-green-500  flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"
                                                     viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round"
                                                                               d="M9 17v-6h13m0 0l-4-4m4 4l-4 4M3 7v10"/></svg>
                                                🧪 Produits Commandés
                                              </span>
                                                <div className="flex-grow border-t border-dashed border-green-500"></div>
                                            </div>


                                            {/* Produits */}
                                            <div className="mt-4 space-y-2">
                                                {/*   <h4 className="text-md font-semibold text-gray-700 mb-2">🧪 Produits Commandés</h4> */}

                                                <div className="grid gap-3">
                                                    {order.items?.map((item, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="flex items-center justify-between bg-white/70 backdrop-blur-sm border border-gray-200 rounded-lg px-4 py-2 shadow-sm hover:shadow-md transition-all"
                                                        >
                                                            <div className="flex flex-col">
                                                                <span
                                                                    className="font-semibold text-gray-800">{item.productName}</span>
                                                                <span
                                                                    className="text-xs text-gray-500">Quantité : {item.quantity}</span>
                                                            </div>
                                                            <div className="text-right">
                                                                  <span className="text-sm text-teal-600 font-bold">
                                                                    {(item.price * item.quantity).toFixed(2)} DH
                                                                  </span>
                                                                <div
                                                                    className="text-xs text-gray-400">({item.price.toFixed(2)} DH
                                                                    / unité)
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>


                                            {/* Bouton PDF */}
                                            <div className="flex justify-end">
                                                <button
                                                    onClick={() => exportToPDF(userFull, order)}
                                                    className="px-4 py-2 my-6 bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition"
                                                >
                                                    Télécharger PDF
                                                </button>
                                            </div>
                                        </div>

                                    ))
                                )}

                                {/* PAGINATION */}
                                {nombrePages > 1 && (
                                    <div className="flex justify-center mt-6 space-x-2">
                                        <button
                                            onClick={() => setPageActuelle((prev) => Math.max(1, prev - 1))}
                                            disabled={pageActuelle === 1}
                                            className="px-3 py-1 rounded border bg-white text-gray-700 hover:bg-teal-100 disabled:opacity-40"
                                        >
                                            ←
                                        </button>

                                        {Array.from({length: nombrePages}).map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setPageActuelle(i + 1)}
                                                className={`px-3 py-1 text-sm font-semibold rounded border ${
                                                    pageActuelle === i + 1
                                                        ? "bg-teal-500 text-white shadow"
                                                        : "bg-white text-gray-700 hover:bg-teal-50"
                                                }`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}

                                        <button
                                            onClick={() => setPageActuelle((prev) => Math.min(nombrePages, prev + 1))}
                                            disabled={pageActuelle === nombrePages}
                                            className="px-3 py-1 rounded border bg-white text-gray-700 hover:bg-teal-100 disabled:opacity-40"
                                        >
                                            →
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Colonne 2 - Infos utilisateur */}
                            <div className="bg-white/90 shadow-lg border border-gray-200 rounded-lg p-1 sticky top-10 h-fit max-h-[90vh] overflow-y-auto">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">👤 Infos Utilisateur</h3>
                                {userFull ? (
                                    <ul className="text-sm text-gray-700 space-y-2 p-1">
                                        <li><span className="font-semibold">Nom :</span> {userFull.fullName}</li>
                                        <li><span className="font-semibold">Email :</span> {userFull.email}</li>
                                        <li><span className="font-semibold">Téléphone :</span> {userFull.phone}</li>
                                        <li>
                                            <span className="font-semibold">Rôle :</span>
                                            <span className={`ml-2 px-2 py-0.5 rounded text-white text-xs font-medium ${userFull.role === 'FOURNISSEUR' ? 'bg-purple-500' : 'bg-teal-500'}`}>
              {userFull.role}
            </span>
                                        </li>
                                    </ul>
                                ) : (
                                    <p className="text-gray-400 italic">Chargement...</p>
                                )}
                            </div>
                        </div>
                    )}


                    {activeTab === "details" && <AccountDetails/>}
                </div>


            </div>
        </div>
    );
};

export default MonCompte;