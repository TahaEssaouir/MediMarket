import React from "react";

const ConseilsSection = () => {
    const conseils = [
        {
            titre: "Hygiène & Désinfection",
            image: "/Hygiène & Désinfection.jpg",
            soustitre: "5 Produits Incontournables Pour Une Désinfection Réussie",
            description: "Pour garantir un environnement stérile, découvrez les indispensables à avoir dans votre cabinet médical. Spray, gel, lingettes..... on vous dit tout.",
        },
        {
            titre: "AMÉNAGEMENT",
            image: "/AMÉNAGEMENT2.jpg",
            soustitre: "Comment Optimiser L’Espace De Votre Cabinet",
            description: " Un cabinet bien organisé améliore l’expérience patient. Voici quelques astuces simples pour agencer votre espace sans négliger le confort.....",
        },
        {
            titre: "L’ASTUCE DU JOUR",
            image: "/ASTUCE DU JOUR2.jpg",
            soustitre: "Pourquoi Il Faut Toujours Avoir Du Matériel De Secours",
            description: "Un oubli peut devenir critique. Ayez toujours un lot de secours pour gants, masques et désinfectants. La prévention passe aussi par l’anticipation.....",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-12">Actualisez Vos Connaissances</h2>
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
