import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Données statiques de blog
const blogData = [
    {
        id: 1,
        title: "Hygiène & Désinfection",
        slug: "Hygiène & Désinfection",
        content: "Le contenu complet de l'article...",
        excerpt: "L'hygiène et la désinfection jouent un rôle essentiel dans la prévention des infections dans les établissements de santé....",
        image: "/Hygiène & Désinfection.jpg",

    },
    {
        id: 2,
        title: "AMÉNAGEMENT",
        slug: "AMÉNAGEMENT",
        content: "Le contenu complet de l'article...",
        excerpt: "Un cabinet médical bien aménagé ne se limite pas à une simple question de décoration. Un aménagement efficace permet d'optimiser les espaces....",
        image: "/AMÉNAGEMENT2.jpg",

    },
    {
        id: 3,
        title: "L’ASTUCE DU JOUR",
        slug: "L’ASTUCE DU JOUR",
        content: "Le contenu complet de l'article...",
        excerpt: "L'importance du matériel de secours dans un cabinet médical ne peut être sous-estimée. Que ce soit pour traiter des blessures mineures.....",
        image: "/ASTUCE DU JOUR2.jpg",
    }
];

const Blog = () => {
    const navigate = useNavigate();

    const handlePostClick = (slug) => {
        // Redirige vers la page détaillée de l'article
        navigate(`/blog/${slug}`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-20">
            <h2 className="text-4xl font-extrabold text-gray-800 text-center mb-10">Blog</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {blogData.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer"
                        onClick={() => handlePostClick(post.slug)}
                    >
                        <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-teal-700">{post.title}</h3>
                            <p className="text-sm text-gray-500">{post.excerpt}</p>
                            {/*  <button className="mt-4 text-teal-500 font-semibold">
                                Lire la suite
                            </button> */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;
