// AvisClients.jsx
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const Star = ({ filled, onEnter, onLeave, onClick, size = 22 }) => (
    <button
        type="button"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onClick={onClick}
        className="transition-transform hover:scale-110"
        aria-label={filled ? "star filled" : "star empty"}
    >
        <FaStar className={filled ? "text-yellow-400" : "text-gray-300"} size={size} />
    </button>
);

const SkeletonReview = () => (
    <div className="animate-pulse border rounded-xl p-4 bg-white/70 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-gray-200" />
            <div className="flex-1">
                <div className="h-3 w-40 bg-gray-200 rounded mb-2" />
                <div className="h-2 w-24 bg-gray-200 rounded" />
            </div>
        </div>
        <div className="h-3 w-5/6 bg-gray-200 rounded mb-2" />
        <div className="h-3 w-2/3 bg-gray-200 rounded" />
    </div>
);

const AvisClients = ({ produitId }) => {
    const [avisList, setAvisList] = useState([]);
    const [loading, setLoading] = useState(true);

    // --- Form ---
    const [note, setNote] = useState(5);
    const [hoverNote, setHoverNote] = useState(0);
    const [commentaire, setCommentaire] = useState("");
    const [userId, setUserId] = useState(null);
    const maxLen = 500;

    // --- Pagination (2ème section : la liste des avis) ---
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(5); // options: 3/5/10

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split(".")[1]));
                setUserId(payload.id);
            } catch {
                /* ignore token invalide */
            }
        }
    }, []);

    const fetchAvis = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:9097/avis/produit/${produitId}`);
            setAvisList(res.data || []);
            setPage(1); // reset sur la première page à chaque refresh
        } catch (err) {
            console.error("Erreur chargement avis :", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (produitId) fetchAvis();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [produitId]);

    // KPIs & distribution
    const { moyenne, total, distribution } = useMemo(() => {
        const total = avisList.length;
        if (!total) return { moyenne: 0, total: 0, distribution: [0, 0, 0, 0, 0] };
        const distribution = [1, 2, 3, 4, 5].map(
            (n) => avisList.filter((a) => Number(a.note) === n).length
        );
        const sum = avisList.reduce((acc, a) => acc + Number(a.note || 0), 0);
        const moyenne = Math.round((sum / total) * 10) / 10;
        return { moyenne, total, distribution };
    }, [avisList]);

    const percent = (count) => (total ? Math.round((count / total) * 100) : 0);

    // ---- Pagination helpers ----
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const pagedAvis = avisList.slice(start, start + pageSize);

    // pages visuelles (fenêtre centrée)
    const buildPages = () => {
        const maxButtons = 5;
        if (totalPages <= maxButtons) return Array.from({ length: totalPages }, (_, i) => i + 1);
        let startPage = Math.max(1, safePage - 2);
        let endPage = Math.min(totalPages, startPage + maxButtons - 1);
        if (endPage - startPage + 1 < maxButtons) startPage = Math.max(1, endPage - maxButtons + 1);
        return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
    };

    const handleSubmitAvis = async (e) => {
        e.preventDefault();
        if (!userId) return toast.error("Veuillez vous connecter pour laisser un avis.");
        if (!note || !commentaire.trim()) return toast.error("Note et commentaire requis.");

        try {
            await axios.post(`http://localhost:9097/avis/add/${userId}/${produitId}`, null, {
                params: { note, commentaire },
            });
            toast.success("Avis envoyé !");
            setCommentaire("");
            setNote(5);
            setHoverNote(0);
            fetchAvis();
        } catch (err) {
            toast.error("Erreur lors de l'envoi de l'avis.");
        }
    };

    return (
        <section className="mt-16">
            {/* Header KPI */}
            <div className="mb-8 rounded-2xl border bg-gradient-to-br from-white to-gray-50 p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Avis Clients</h2>

                <div className="grid md:grid-cols-3 gap-6 items-center">
                    {/* Bloc moyenne */}
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 font-extrabold text-xl shadow">
                            {moyenne.toFixed(1)}
                        </div>
                        <div>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <FaStar
                                        key={i}
                                        className={i < Math.round(moyenne) ? "text-yellow-400" : "text-gray-300"}
                                    />
                                ))}
                            </div>
                            <p className="text-sm text-gray-500">{total} avis</p>
                        </div>
                    </div>

                    {/* Séparateur */}
                    <div className="hidden md:block h-12 w-px bg-gray-200 mx-auto" />

                    {/* Distribution */}
                    <div className="md:col-span-2 space-y-2">
                        {[5, 4, 3, 2, 1].map((n) => {
                            const count = distribution[n - 1];
                            const p = percent(count);
                            return (
                                <div key={n} className="flex items-center gap-3">
                                    <span className="w-8 text-sm font-semibold text-gray-700">{n}★</span>
                                    <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${
                                                n >= 4 ? "bg-green-400" : n === 3 ? "bg-yellow-400" : "bg-red-400"
                                            }`}
                                            style={{ width: `${p}%` }}
                                        />
                                    </div>
                                    <span className="w-10 text-right text-xs text-gray-500">{p}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Liste des avis (2ème section) */}
            <div className="space-y-4 mb-6">
                {/* Barre de contrôle pagination */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-gray-600">
                        Affichage{" "}
                        <span className="font-semibold">
              {total ? start + 1 : 0}-{Math.min(start + pageSize, total)}
            </span>{" "}
                        sur <span className="font-semibold">{total}</span> avis
                    </p>

                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Avis / page :</span>
                        <select
                            className="border rounded-md px-2 py-1 text-sm"
                            value={pageSize}
                            onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setPage(1);
                            }}
                        >
                            {[3, 5, 10].map((n) => (
                                <option key={n} value={n}>
                                    {n}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <>
                        <SkeletonReview />
                        <SkeletonReview />
                    </>
                ) : total > 0 ? (
                    pagedAvis.map((avis) => (
                        <article
                            key={avis.id}
                            className="border rounded-xl p-5 bg-white/90 shadow-sm hover:shadow-md transition"
                        >
                            <header className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    {/* Avatar initiales */}
                                    <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                                        {String(avis.userGetDTO?.fullName || "U").trim().charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-800 font-semibold">
                                            {avis.userGetDTO?.fullName || "Utilisateur"}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(avis.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                {/* Badge note */}
                                <div className="flex items-center gap-1 text-sm">
                  <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-semibold">
                    {avis.note}/5
                  </span>
                                    <div className="flex">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className={i < avis.note ? "text-yellow-400" : "text-gray-300"}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </header>

                            <p className="text-gray-700 leading-relaxed">“{avis.commentaire}”</p>
                        </article>
                    ))
                ) : (
                    <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-700 text-sm px-4 py-3 rounded-xl w-fit">
                        <svg width="16" height="16" fill="currentColor" className="opacity-80">
                            <path d="M7.001 1.167a1 1 0 0 1 1.998 0l.36 4.819a1 1 0 0 0 .69.86l4.467 1.343a1 1 0 0 1 .365 1.728l-3.53 2.847a1 1 0 0 0-.34 1.046l1.19 4.597a1 1 0 0 1-1.51 1.112L8 16.61l-3.69 2.91a1 1 0 0 1-1.51-1.112l1.19-4.597a1 1 0 0 0-.34-1.046L.12 9.917a1 1 0 0 1 .365-1.728l4.467-1.343a1 1 0 0 0 .69-.86l.36-4.819Z" />
                        </svg>
                        Il n’y a pas encore d’avis. Soyez le premier !
                    </div>
                )}
            </div>

            {/* Pagination UI */}
            {totalPages > 1 && (
                <nav className="flex items-center justify-center gap-2 mb-10">
                    <button
                        className="px-2.5 py-1.5 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-40"
                        onClick={() => setPage(1)}
                        disabled={safePage === 1}
                        aria-label="Première page"
                    >
                        «
                    </button>
                    <button
                        className="px-2.5 py-1.5 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-40"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        aria-label="Page précédente"
                    >
                        ‹
                    </button>

                    {buildPages().map((p) => (
                        <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`px-3 py-1.5 border rounded-md text-sm transition ${
                                p === safePage
                                    ? "bg-teal-500 border-teal-500 text-white shadow"
                                    : "bg-white hover:bg-teal-50"
                            }`}
                        >
                            {p}
                        </button>
                    ))}

                    <button
                        className="px-2.5 py-1.5 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-40"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={safePage === totalPages}
                        aria-label="Page suivante"
                    >
                        ›
                    </button>
                    <button
                        className="px-2.5 py-1.5 border rounded-md text-sm bg-white hover:bg-gray-50 disabled:opacity-40"
                        onClick={() => setPage(totalPages)}
                        disabled={safePage === totalPages}
                        aria-label="Dernière page"
                    >
                        »
                    </button>
                </nav>
            )}

            {/* Formulaire d’avis */}
            <form
                onSubmit={handleSubmitAvis}
                className="border rounded-2xl bg-white/95 backdrop-blur p-6 shadow-md"
            >
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Laissez un avis</h3>
                <p className="text-sm text-gray-500 mb-4">Partagez votre expérience avec ce produit.</p>

                {/* Sélecteur d’étoiles */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Votre note</label>
                    <div className="flex items-center gap-2">
                        {Array.from({ length: 5 }).map((_, i) => {
                            const index = i + 1;
                            return (
                                <Star
                                    key={index}
                                    filled={index <= (hoverNote || note)}
                                    onEnter={() => setHoverNote(index)}
                                    onLeave={() => setHoverNote(0)}
                                    onClick={() => setNote(index)}
                                    size={26}
                                />
                            );
                        })}
                        <span className="ml-2 text-sm text-gray-600">{note} / 5</span>
                    </div>
                </div>

                {/* Commentaire */}
                <div className="mb-5">
                    <label htmlFor="commentaire" className="block text-sm font-medium text-gray-700 mb-2">
                        Commentaire
                    </label>
                    <textarea
                        id="commentaire"
                        value={commentaire}
                        onChange={(e) => setCommentaire(e.target.value.slice(0, maxLen))}
                        rows={4}
                        placeholder="Ex.: Très bon produit, bonne qualité…"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-inner"
                        required
                    />
                    <div className="mt-1 text-xs text-gray-400 text-right">
                        {commentaire.length}/{maxLen}
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => {
                            setCommentaire("");
                            setNote(5);
                            setHoverNote(0);
                        }}
                        className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-50"
                    >
                        Réinitialiser
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-teal-600 to-green-500 text-white font-semibold shadow hover:shadow-lg transition"
                    >
                        Soumettre
                    </button>
                </div>
            </form>
        </section>
    );
};

export default AvisClients;
