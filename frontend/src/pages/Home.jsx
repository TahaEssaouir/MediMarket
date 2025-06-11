import React from "react";

const banners = [
    {
        title: "Produit Dentaire",
        desc: "Découvrez Notre Large Sélection Des Derniers Produits Dentaires",
        img: "/4af32ce5-be01-4782-b9e0-baf116a43abd.png",
    },
    {
        title: "Produit Medical",
        desc: "Découvrez Notre Large Sélection Des Derniers Produits Médicaux",
        img: "/a67dd006-dd9e-472b-ae9d-7a4aecbeda29.png",
    },
    {
        title: "Produit Parapharmacie",
        desc: "Découvrez Notre Large Sélection Des Derniers Produits Parapharmacie",
        img: "/53031017-6f5e-4c9b-8f08-e4455e53b0af.png",
    },
];

const Home = () => {
    return (
        <div className="w-full overflow-hidden">
            <div className="relative w-full">
                {/* Slider (fixe ici pour la démo) */}
                {banners.map((banner, i) => (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-2 bg-teal-900 text-white h-[400px] md:h-[500px]">
                        <div className="flex flex-col justify-center items-start p-8 space-y-4">
                            <h1 className="text-3xl md:text-5xl font-bold">{banner.title}</h1>
                            <p className="text-md md:text-lg text-teal-100 max-w-xl">{banner.desc}</p>
                            <button className="bg-white text-teal-600 px-6 py-2 rounded-xl text-sm font-bold shadow hover:bg-teal-100 transition">
                                Découvrir Plus
                            </button>
                        </div>
                        <div className="relative">
                            <img
                                src={banner.img}
                                alt={banner.title}
                                className="object-cover w-full h-full rounded-l-none md:rounded-l-[100px]"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
