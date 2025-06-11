import React from 'react';
import {
    FaFacebookF, FaInstagram, FaLinkedinIn, FaShippingFast  , FaRegCommentDots, FaMobileAlt, FaHandHoldingUsd
} from 'react-icons/fa';
import { NavLink } from "react-router-dom";


const Footer = () => {
    return (
        <footer className="mt-16 text-gray-800">
            {/* Avantages */}
            <div className="relative bg-gradient-to-br from-white via-teal-50 to-green-100 py-12 border-t border-gray-200">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4 text-center">
                    {[
                        {
                            icon: <FaHandHoldingUsd  />,
                            title: "Paiement à la livraison",
                            desc: "Pratique & sans stress.",
                        },
                        {
                            icon: <FaShippingFast  />,
                            title: "Expédition Rapide",
                            desc: "Traitement sous 24h et livraison dans tout le Maroc.",
                        },
                        {
                            icon: <FaRegCommentDots />,
                            title: "Assistance Personnalisée",
                            desc: "Une équipe dédiée pour répondre à vos besoins spécifiques.",
                        },
                        {
                            icon: <FaMobileAlt />,
                            title: "Command Facile",
                            desc: "Passez vos commandes en quelques clics depuis mobile ou ordinateur.",
                        }
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="bg-white/80 backdrop-blur-md border border-teal-100 rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <div className="text-4xl text-teal-600 mb-4 animate-bounce">{item.icon}</div>
                            <h4 className="text-lg font-bold text-gray-800 mb-1 uppercase tracking-wide">{item.title}</h4>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>


            {/* Footer principal */}
            <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-green-500 text-white py-12 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Description */}
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4">MediMarket</h3>
                        <p className="text-green-100 text-sm leading-relaxed text-left max-w-prose">
                            Bienvenue sur votre MarketPlace Médicale. Nous accompagnons les professionnels et
                            établissements
                            de santé avec une large sélection de produits médicaux fiables et certifiés. Qualité,
                            sécurité et
                            service sont nos engagements.
                        </p>

                    </div>

                    {/* Liens - Menu */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3 border-b border-white pb-1">Menu</h4>
                        <ul className="space-y-2 text-sm">
                            {[
                                {href: '/', label: 'Accueil'},
                                {href: '/products', label: 'Boutique'},
                                {href: '/about', label: 'À propos'},
                                {href: '#', label: 'Contact'},
                            ].map((item, index) => (
                                <li key={index}>
                                    <a
                                        href={item.href}
                                        className="block py-1 px-2 rounded hover:bg-white hover:text-green-700 transition-colors duration-200"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Liens - Espace perso */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3 border-b border-white pb-1">Mon Espace</h4>
                        <ul className="space-y-2 text-sm">
                            {[
                                {href: '/mon-compte', label: 'Mon compte'},
                                {href: '/mon-compte', label: 'Mes commandes'},
                            ].map((item, index) => (
                                <li key={index}>
                                    <NavLink
                                        to={item.href}
                                        className="block py-1 px-2 rounded hover:bg-white hover:text-green-700 transition-colors duration-200"
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}

                        </ul>
                    </div>

                    {/* Réseaux sociaux */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3 border-b border-white pb-1">Réseaux Sociaux</h4>
                        <div className="flex space-x-3 mt-4">
                            {[{
                                icon: <FaFacebookF/>,
                                color: 'bg-blue-600',
                                hover: 'hover:bg-white hover:text-blue-600',
                            }, {
                                icon: <FaInstagram/>,
                                color: 'bg-pink-500',
                                hover: 'hover:bg-white hover:text-pink-500',
                            }, {
                                icon: <FaLinkedinIn/>,
                                color: 'bg-blue-800',
                                hover: 'hover:bg-white hover:text-blue-800',
                            }].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className={`${social.color} ${social.hover} text-white w-10 h-10 flex items-center justify-center rounded-full text-lg transition-colors duration-300`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
