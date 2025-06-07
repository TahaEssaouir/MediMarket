import React from 'react';
import { FaTruck, FaDollarSign, FaCreditCard, FaHeadset, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="mt-16">
            {/* Première section avec les avantages */}
            <div className="bg-gray-50 py-10 border-t border-gray-200">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 text-center">
                    {[
                        { icon: <FaTruck />, title: 'Livraison Rapide', desc: 'Partout au Maroc !' },
                        { icon: <FaDollarSign />, title: 'Paiement à la livraison', desc: 'Possibilité de payer à la livraison.' },
                        { icon: <FaCreditCard />, title: 'Paiement sécurisé', desc: 'Payer avec multiple méthode.' },
                        { icon: <FaHeadset />, title: 'Centre d\'assistance', desc: '24h / 7jrs.' }
                    ].map((item, index) => (
                        <div key={index} className="hover:bg-white hover:shadow-md transition-all duration-300 rounded-lg p-4">
                            <div className="flex justify-center mb-2 text-teal-500 text-4xl">
                                {item.icon}
                            </div>
                            <h4 className="font-semibold text-lg text-gray-800">{item.title}</h4>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer principal */}
            <div className="bg-green-500 text-white py-12 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Bloc 1 */}
                    <div className="md:col-span-2 mt-7">
                        <h3 className="text-xl font-bold mb-3">MediMarket</h3>
                        <p className="text-base text-green-100 leading-relaxed">
                            Bienvenue sur un MarketPlace Médicale, votre partenaire de confiance pour tous vos besoins en matériel médical.
                            Nous sommes dédiés à fournir aux professionnels de santé,
                            aux établissements médicaux et aux particuliers une vaste sélection de produits médicaux de haute qualité.
                        </p>
                    </div>


                    {/* Bloc 2 */}
                    <div>
                        <h4 className="text-lg mt-7 font-semibold mb-3 border-b border-white pb-1">Menu</h4>
                        <ul className="space-y-2 text-sm text-green-100">
                            {[
                                { href: '/', label: 'Accueil' },
                                { href: '/products', label: 'Boutique' },
                                { href: '/about', label: 'À propos' },
                                { href: '#', label: 'Contact' }
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="hover:bg-green-600 rounded transition-colors duration-200"
                                >
                                    <a href={item.href} className="block w-full py-1 px-2">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Bloc 3 */}
                    <div>
                        <h4 className="text-lg font-semibold mt-7 mb-3 border-b border-white pb-1">Mon Espace</h4>
                        <ul className="space-y-2 text-sm text-green-100">
                            {[
                                { href: '/mon-compte', label: 'Mon compte' },
                                { href: '#', label: 'Mes commandes' }
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="hover:bg-green-600 rounded transition-colors duration-200"
                                >
                                    <a href={item.href} className="block w-full py-1 px-2">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Bloc 4 */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3 mt-7 border-b border-white pb-1">Réseaux Sociaux</h4>
                        <div className="flex space-x-4 text-xl mt-3">
                            <a
                                href="#"
                                className="transition-colors duration-300 hover:text-[#1877F2]"
                            >
                                <FaFacebookF />
                            </a>
                            <a
                                href="#"
                                className="transition-colors duration-300 hover:text-[#E1306C]"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="#"
                                className="transition-colors duration-300 hover:text-[#0A66C2]"
                            >
                                <FaLinkedinIn />
                            </a>
                        </div>
                    </div>


                </div>
            </div>
        </footer>
    );
};

export default Footer;
