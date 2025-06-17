import React from "react";
import { useNavigate } from "react-router-dom";

const ConseilsSection = () => {
    const navigate = useNavigate();  // Ajouter useNavigate ici

    const conseils = [
        {
            titre: "Hygiène & Désinfection",
            image: "/Hygiène & Désinfection.jpg",
            soustitre: "5 Produits Incontournables Pour Une Désinfection Réussie",
            description: "L'hygiène et la désinfection jouent un rôle essentiel dans la prévention des infections dans les établissements de santé....",
        },
        {
            titre: "AMÉNAGEMENT",
            image: "/AMÉNAGEMENT2.jpg",
            soustitre: "Comment Optimiser L’Espace De Votre Cabinet",
            description: "Un cabinet médical bien aménagé ne se limite pas à une simple question de décoration. Un aménagement efficace permet d'optimiser les espaces....",
        },
        {
            titre: "L’ASTUCE DU JOUR",
            image: "/ASTUCE DU JOUR2.jpg",
            soustitre: "Pourquoi Il Faut Toujours Avoir Du Matériel De Secours",
            description: "L'importance du matériel de secours dans un cabinet médical ne peut être sous-estimée. Que ce soit pour traiter des blessures mineures.....",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-12">Blog</h2>
            {/* Voir Tous aligné à droite */}
            <div className="text-right mb-6">
                <span
                    onClick={() => navigate("/blog")}  // Utilisation de navigate ici
                    className="cursor-pointer text-teal-500 text-lg font-semibold hover:underline"
                >
                    Voir Tous
                </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {conseils.map((item, index) => (
                    <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition-all overflow-hidden">
                        <img
                            src={item.image}
                            alt={item.titre}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-6 text-left">
                            <h3 className="text-xl font-bold text-teal-700 uppercase mb-2">{item.titre}</h3>
                            <h4 className="text-lg font-semibold text-gray-800 mb-3">{item.soustitre}</h4>
                            <p className="text-gray-600 text-sm">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ConseilsSection;
