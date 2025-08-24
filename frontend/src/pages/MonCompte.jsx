import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AccountDetails from "./AccountDetails";
import { exportToPDF } from "../utils/exportToPDF.js";

const backend = "http://localhost:9097";

const vendorChipStyle = (status) => {
    switch (status) {
        case "PENDING":
            return "bg-yellow-100 text-yellow-800 border border-yellow-300";
        case "UNDER_REVIEW":
            return "bg-blue-100 text-blue-800 border border-blue-300";
        case "APPROVED":
            return "bg-green-100 text-green-800 border border-green-300";
        case "REJECTED":
            return "bg-red-100 text-red-800 border border-red-300";
        default: // NONE
            return "bg-gray-100 text-gray-600 border border-gray-300";
    }
};

const MonCompte = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("dashboard");

    // commandes & pagination
    const [orders, setOrders] = useState([]);
    const commandesParPage = 5;
    const [pageActuelle, setPageActuelle] = useState(1);

    // filtres commandes
    const [searchId, setSearchId] = useState("");
    const [searchDate, setSearchDate] = useState("");

    // infos utilisateur (colonne droite)
    const [userFull, setUserFull] = useState(null);

    // --- MODAL KYC ---
    const [kycOpen, setKycOpen] = useState(false);
    const [kycSubmitting, setKycSubmitting] = useState(false);

    // --- type de vendeur ---
    const [vendorType, setVendorType] = useState("PARTICULIER"); // ENTREPRISE | PARTICULIER

    // --- statut vendeur (NOUVEAU) ---
    const [vendorStatus, setVendorStatus] = useState("NONE"); // NONE par défaut

    // champs KYC
    const [companyName, setCompanyName] = useState("");
    const [companyAddress, setCompanyAddress] = useState("");
    const [website, setWebsite] = useState("");
    const [ice, setIce] = useState("");
    const [rc, setRc] = useState("");

    // fichiers KYC
    const [cinRecto, setCinRecto] = useState(null);
    const [cinVerso, setCinVerso] = useState(null);
    const [patenteFile, setPatenteFile] = useState(null);
    const [rcFile, setRcFile] = useState(null);
    const [iceDocFile, setIceDocFile] = useState(null);
    const [autreDoc, setAutreDoc] = useState(null);

    // 1) Chargement utilisateur + statut vendeur
    useEffect(() => {
        const run = async () => {
            try {
                const token = localStorage.getItem("token");

                const me = await axios.get(`${backend}/users/get-info`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUser(me.data.userGetDTO);

                // statut vendeur
                try {
                    const st = await axios.get(`${backend}/vendor/my-status`, {
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    const s = (st?.data?.status || "NONE").toUpperCase();
                    setVendorStatus(["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"].includes(s) ? s : "NONE");
                } catch (err) {
                    // 404/204 -> pas de demande
                    setVendorStatus("NONE");
                }
            } catch (err) {
                console.error("Erreur chargement user/status :", err);
                toast.error("Veuillez vous connecter !");
            } finally {
                setLoading(false);
            }
        };
        run();
    }, []);

    // 2) Ouvrir le modal KYC
    const openKycModal = () => {
        if (user?.role?.toUpperCase() !== "USER") {
            toast.info("Votre compte a déjà des privilèges vendeur ou administrateur.");
            return;
        }
        setKycOpen(true);
    };

    // 3) Soumission KYC
    const submitKycRequest = async () => {
        // validations selon vendorType
        if (vendorType === "ENTREPRISE") {
            if (!companyName.trim()) return toast.error("Nom de l'entreprise obligatoire.");
            if (!ice.trim()) return toast.error("ICE obligatoire.");
            if (!rc.trim()) return toast.error("RC obligatoire.");
            if (!patenteFile) return toast.error("Patente (document) obligatoire.");
            if (!rcFile) return toast.error("Document RC obligatoire.");
            if (!iceDocFile) return toast.error("Document ICE obligatoire.");
        } else {
            if (!cinRecto || !cinVerso) return toast.error("CIN recto et verso sont obligatoires.");
        }

        setKycSubmitting(true);
        try {
            const token = localStorage.getItem("token");

            const dataDto = { vendorType, companyName, companyAddress, website, ice, rc };
            const formData = new FormData();
            formData.append("data", new Blob([JSON.stringify(dataDto)], { type: "application/json" }));

            if (cinRecto) formData.append("cinRecto", cinRecto);
            if (cinVerso) formData.append("cinVerso", cinVerso);
            if (patenteFile) formData.append("patente", patenteFile);
            if (rcFile) formData.append("rc", rcFile);
            if (iceDocFile) formData.append("iceDoc", iceDocFile);
            if (autreDoc) formData.append("autre", autreDoc);

            await axios.post(`${backend}/vendor/request`, formData, {
                headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
            });

            toast.success("Votre demande fournisseur a été envoyée et est en attente de vérification.");
            // On passe immédiatement en PENDING côté UI
            setVendorStatus("PENDING");

            // reset formulaire KYC
            setKycOpen(false);
            setVendorType("PARTICULIER");
            setCompanyName("");
            setCompanyAddress("");
            setWebsite("");
            setIce("");
            setRc("");
            setCinRecto(null);
            setCinVerso(null);
            setPatenteFile(null);
            setRcFile(null);
            setIceDocFile(null);
            setAutreDoc(null);
        } catch (err) {
            console.error(err);
            toast.error(err?.response?.data?.message || "Vous avez déjà une demande en cours de traitement.");
        } finally {
            setKycSubmitting(false);
        }
    };

    // 4) Déconnexion
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("panierId");
        window.location.href = "/login";
    };

    // 5) Commandes (fetch si onglet "orders")
    useEffect(() => {
        const fetchOrders = async () => {
            const userId = localStorage.getItem("userId");
            const token = localStorage.getItem("token");
            try {
                const res = await axios.get(`${backend}/commandes/${userId}/orders`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setOrders(res.data.data);
            } catch (err) {
                toast.error("Erreur chargement commandes");
                console.error(err);
            }
        };
        if (activeTab === "orders") fetchOrders();
    }, [activeTab]);

    // 6) Infos utilisateur détaillées (colonne droite) quand onglet "orders"
    useEffect(() => {
        const fetchUserFullInfo = async () => {
            const userId = localStorage.getItem("userId");
            const token = localStorage.getItem("token");
            try {
                const res = await axios.get(`${backend}/users/get-by-id/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUserFull(res.data.userGetDTO);
            } catch (err) {
                toast.error("Erreur chargement info utilisateur");
                console.error(err);
            }
        };
        if (activeTab === "orders") fetchUserFullInfo();
    }, [activeTab]);

    // 7) Filtres + pagination commandes
    const filteredOrders = orders.filter((order) => {
        const matchId = searchId ? order.id.toString().includes(searchId) : true;
        const matchDate = searchDate ? order.orderDate === searchDate : true;
        return matchId && matchDate;
    });
    const indexDerniere = pageActuelle * commandesParPage;
    const indexPremiere = indexDerniere - commandesParPage;
    const commandesAffichees = filteredOrders.slice(indexPremiere, indexDerniere);
    const nombrePages = Math.ceil(filteredOrders.length / commandesParPage);

    // 8) Envoi facture
    const handleSendInvoice = async (commandeId) => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.post(
                `${backend}/mail/send-invoice/${commandeId}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(res.data);
        } catch (err) {
            console.error("Erreur envoi facture par mail", err);
            toast.error("Échec de l'envoi de la facture par mail.");
        }
    };

    if (loading) return <div className="text-center py-10">Chargement...</div>;

    return (
        <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded shadow-md">
            <div className="flex gap-10">
                {/* Sidebar */}
                <div className="w-1/4 border-r pr-6">
                    <ul className="space-y-4 text-gray-700 font-medium">
                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${
                                activeTab === "dashboard" ? "bg-teal-100 text-teal-800" : "hover:bg-teal-100 text-black-600"
                            }`}
                            onClick={() => setActiveTab("dashboard")}
                        >
                            Dashboard
                        </li>

                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${
                                activeTab === "orders" ? "bg-teal-100 text-teal-800" : "hover:bg-teal-100 text-black-600"
                            }`}
                            onClick={() => setActiveTab("orders")}
                        >
                            Mes commandes
                        </li>

                        <li
                            className={`cursor-pointer px-3 py-2 rounded transition ${
                                activeTab === "details" ? "bg-teal-100 text-teal-800" : "hover:bg-teal-100 text-black-600"
                            }`}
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

                {/* Main */}
                <div className="flex-1 space-y-4">
                    {activeTab === "dashboard" && user && (
                        <>
                            <p className="text-2xl">
                                Bienvenue{" "}
                                <strong className="text-green-600 text-xl">{user.fullName}</strong>
                            </p>
                            <p>
                                Depuis le tableau de bord de votre compte, vous pouvez consulter vos commandes récentes, modifier votre
                                mot de passe et les détails de votre compte.
                            </p>

                            <div className="mt-4 space-y-2">
                                <p className="text-2xl">
                                    Votre rôle :{" "}
                                    <span className="font-semibold text-green-600 text-xl">{user.role}</span>
                                </p>

                                {/* Statut vendeur */}
                                <p className="flex items-center gap-2">
                                    <span>Statut vendeur :</span>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${vendorChipStyle(vendorStatus)}`}>
                    {vendorStatus}
                  </span>
                                </p>
                            </div>

                            <p className="mt-2">
                                Les vendeurs peuvent vendre des produits et gérer un magasin avec un tableau de bord de vendeur.
                            </p>

                            {/* Bouton demande KYC : visible si role USER ET pas déjà en cours/validé */}
                            {user.role?.toUpperCase() === "USER" && ["NONE", "REJECTED"].includes(vendorStatus) && (
                                <button
                                    className="w-full mt-4 bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white font-bold py-3 rounded-lg shadow-md transition"
                                    onClick={openKycModal}
                                >
                                    Devenir Vendeur (KYC)
                                </button>
                            )}

                            {/* Indication si demande en cours/validée */}
                            {user.role?.toUpperCase() === "USER" && ["PENDING", "UNDER_REVIEW"].includes(vendorStatus) && (
                                <div className="mt-4 rounded border border-blue-200 bg-blue-50 text-blue-700 px-4 py-3">
                                    Votre demande est {vendorStatus === "PENDING" ? "en attente" : "en cours de revue"}.
                                </div>
                            )}

                            {user.role?.toUpperCase() === "USER" && vendorStatus === "APPROVED" && (
                                <div className="mt-4 rounded border border-green-200 bg-green-50 text-green-700 px-4 py-3">
                                    Félicitations, votre compte vendeur est actif.
                                </div>
                            )}
                        </>
                    )}

                    {/* Orders */}
                    {activeTab === "orders" && (
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Liste + pagination */}
                            <div className="md:col-span-2 space-y-6">
                                <h2 className="text-2xl font-bold text-teal-700 mb-4">📦 Mes commandes</h2>

                                {/* Filtres */}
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
                                    <div className="bg-red-100 text-teal-700 px-4 py-2 rounded-md w-fit font-medium">
                                        Il n'y a pas encore de critiques.
                                    </div>
                                ) : (
                                    commandesAffichees.map((order) => (
                                        <div
                                            key={order.id}
                                            className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300 relative"
                                        >
                                            {/* ID */}
                                            <div className="flex justify-center mb-2">
                                                <div className="text-sm font-bold text-teal-700 bg-teal-50 px-4 py-1 rounded-full shadow-sm">
                                                    ID Commande #{order.id}
                                                </div>
                                            </div>

                                            {/* date + statut */}
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="text-md font-semibold text-gray-700">📅 {order.orderDate}</h4>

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

                                            {/* détails prix */}
                                            <div className="bg-white/60 backdrop-blur-md border border-gray-200 rounded-xl p-4 shadow-inner space-y-2 mt-4">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm text-gray-600 font-medium">💰 Sous-total :</span>
                                                    <span className="bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full shadow-sm">
                            {order.totalAmount.toFixed(2)} DH
                          </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm text-gray-600 font-medium">🚚 Livraison :</span>
                                                    <span className="bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full shadow-sm">
                            {(order.fraisLivraison || 0).toFixed(2)} DH
                          </span>
                                                </div>
                                                <div className="flex justify-between items-center border-t pt-2 mt-2">
                                                    <span className="text-base font-bold text-gray-800">✅ Total TTC :</span>
                                                    <span className="bg-green-100 text-green-700 font-bold px-4 py-1 rounded-full shadow">
                            {(order.totalAmount + (order.fraisLivraison || 0)).toFixed(2)} DH
                          </span>
                                                </div>
                                            </div>

                                            {/* séparateur */}
                                            <div className="flex items-center justify-center my-6">
                                                <div className="flex-grow border-t border-dashed border-green-500"></div>
                                                <span className="mx-4 text-green-500  flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6h13m0 0l-4-4m4 4l-4 4M3 7v10" />
                          </svg>
                          🧪 Produits Commandés
                        </span>
                                                <div className="flex-grow border-t border-dashed border-green-500"></div>
                                            </div>

                                            {/* produits */}
                                            <div className="mt-4 space-y-2">
                                                <div className="grid gap-3">
                                                    {order.items?.map((item, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="flex items-center justify-between bg-white/70 backdrop-blur-sm border border-gray-200 rounded-lg px-4 py-2 shadow-sm hover:shadow-md transition-all"
                                                        >
                                                            <div className="flex flex-col">
                                                                <span className="font-semibold text-gray-800">{item.productName}</span>
                                                                <span className="text-xs text-gray-500">Quantité : {item.quantity}</span>
                                                            </div>
                                                            <div className="text-right">
                                <span className="text-sm text-teal-600 font-bold">
                                  {(item.price * item.quantity).toFixed(2)} DH
                                </span>
                                                                <div className="text-xs text-gray-400">({item.price.toFixed(2)} DH / unité)</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* actions */}
                                            <div className="flex flex-wrap justify-end gap-2 mt-4">
                                                <button onClick={() => exportToPDF(userFull, order)}
                                                    className="px-4 py-2 my-2 bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition"
                                                >
                                                    Télécharger PDF
                                                </button>
                                                <button
                                                    onClick={() => handleSendInvoice(order.id)}
                                                    className="px-4 py-2 my-2 bg-white border border-teal-500 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-50 transition"
                                                >
                                                    Envoyer la facture par email
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}

                                {/* pagination */}
                                {nombrePages > 1 && (
                                    <div className="flex justify-center mt-6 space-x-2">
                                        <button
                                            onClick={() => setPageActuelle((prev) => Math.max(1, prev - 1))}
                                            disabled={pageActuelle === 1}
                                            className="px-3 py-1 rounded border bg-white text-gray-700 hover:bg-teal-100 disabled:opacity-40"
                                        >
                                            ←
                                        </button>

                                        {Array.from({ length: nombrePages }).map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setPageActuelle(i + 1)}
                                                className={`px-3 py-1 text-sm font-semibold rounded border ${
                                                    pageActuelle === i + 1 ? "bg-teal-500 text-white shadow" : "bg-white text-gray-700 hover:bg-teal-50"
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

                            {/* Infos utilisateur */}
                            <div className="bg-white/90 shadow-lg border border-gray-200 rounded-lg p-1 sticky top-10 h-fit max-h-[90vh] overflow-y-auto">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">👤 Infos Utilisateur</h3>
                                {userFull ? (
                                    <ul className="text-sm text-gray-700 space-y-2 p-1">
                                        <li>
                                            <span className="font-semibold">Nom :</span> {userFull.fullName}
                                        </li>
                                        <li>
                                            <span className="font-semibold">Email :</span> {userFull.email}
                                        </li>
                                        <li>
                                            <span className="font-semibold">Téléphone :</span> {userFull.phone}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="font-semibold">Rôle :</span>
                                            <span
                                                className={`px-2 py-0.5 rounded text-white text-xs font-medium ${
                                                    userFull.role === "FOURNISSEUR" ? "bg-purple-500" : "bg-teal-500"
                                                }`}
                                            >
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

                    {activeTab === "details" && <AccountDetails />}
                </div>
            </div>

            {/* -------- MODAL KYC -------- */}
            {kycOpen && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl">
                        <div className="px-6 py-4 border-b flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-teal-700">Demande Fournisseur (KYC)</h3>
                            <button
                                className="text-gray-500 hover:text-gray-700"
                                onClick={() => (!kycSubmitting ? setKycOpen(false) : null)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                            {/* Type de vendeur */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Type de vendeur *</label>
                                <select
                                    className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                    value={vendorType}
                                    onChange={(e) => setVendorType(e.target.value)}
                                >
                                    <option value="PARTICULIER">Particulier (sans entreprise)</option>
                                    <option value="ENTREPRISE">Entreprise</option>
                                </select>
                            </div>

                            {/* ENTREPRISE */}
                            {vendorType === "ENTREPRISE" && (
                                <>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Nom de l'entreprise *</label>
                                        <input
                                            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                            value={companyName}
                                            onChange={(e) => setCompanyName(e.target.value)}
                                            placeholder="Ex: MedTimo SARL"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Adresse</label>
                                        <input
                                            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                            value={companyAddress}
                                            onChange={(e) => setCompanyAddress(e.target.value)}
                                            placeholder="Adresse complète"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Site Web</label>
                                        <input
                                            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                            value={website}
                                            onChange={(e) => setWebsite(e.target.value)}
                                            placeholder="https://..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">ICE *</label>
                                        <input
                                            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                            value={ice}
                                            onChange={(e) => setIce(e.target.value)}
                                            placeholder="Ex: 001234567"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">RC *</label>
                                        <input
                                            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500"
                                            value={rc}
                                            onChange={(e) => setRc(e.target.value)}
                                            placeholder="Numéro RC"
                                        />
                                    </div>
                                </>
                            )}

                            {/* PARTICULIER : CIN obligatoires */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    CIN Recto {vendorType === "PARTICULIER" ? "*" : ""}
                                </label>
                                <input type="file" className="mt-1 w-full" onChange={(e) => setCinRecto(e.target.files[0])} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    CIN Verso {vendorType === "PARTICULIER" ? "*" : ""}
                                </label>
                                <input type="file" className="mt-1 w-full" onChange={(e) => setCinVerso(e.target.files[0])} />
                            </div>

                            {/* ENTREPRISE : docs obligatoires */}
                            {vendorType === "ENTREPRISE" && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Patente *</label>
                                        <input type="file" className="mt-1 w-full" onChange={(e) => setPatenteFile(e.target.files[0])} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">RC (Document) *</label>
                                        <input type="file" className="mt-1 w-full" onChange={(e) => setRcFile(e.target.files[0])} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">ICE (Document) *</label>
                                        <input type="file" className="mt-1 w-full" onChange={(e) => setIceDocFile(e.target.files[0])} />
                                    </div>
                                </>
                            )}

                            <div className="md:col-span-2 flex justify-end gap-3 pt-2">
                                <button
                                    className="px-4 py-2 rounded border text-gray-700 hover:bg-gray-50"
                                    onClick={() => (!kycSubmitting ? setKycOpen(false) : null)}
                                >
                                    Annuler
                                </button>
                                <button
                                    disabled={kycSubmitting}
                                    onClick={submitKycRequest}
                                    className={`px-4 py-2 rounded text-white ${
                                        kycSubmitting ? "bg-teal-300" : "bg-teal-600 hover:bg-teal-700"
                                    }`}
                                >
                                    {kycSubmitting ? "Envoi..." : "Envoyer la demande"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* -------- FIN MODAL KYC -------- */}
        </div>
    );
};

export default MonCompte;
