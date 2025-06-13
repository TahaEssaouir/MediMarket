import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Flèche gauche
const PrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute z-30 left-4 top-1/2 transform -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow-lg w-10 h-10 flex items-center justify-center"
    >
        <FaChevronLeft className="text-xl" />
    </button>
);

// Flèche droite
const NextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute z-30 right-4 top-1/2 transform -translate-y-1/2 bg-white text-teal-700 hover:bg-teal-100 rounded-full shadow-lg w-10 h-10 flex items-center justify-center"
    >
        <FaChevronRight className="text-xl" />
    </button>
);

// Bannières à afficher
const banners = [

    //Appareillage
    {
        title: "Produit Dentaire",
        desc: "Découvrez Notre Large Sélection Des Derniers Produits Dentaires",
        img: "/Dentaire2.avif",
    },
    {
        title: "Produit Médical",
        desc: "Découvrez Notre Large Sélection Des Derniers Produits Médicaux",
        img: "/Medicale1.jpg",
    },
    {
        title: "Produit Parapharmacie",
        desc: "Large choix de produits parapharmaceutiques certifiés.",
        img: "/Parapharmacie-1250.jpeg",
    },
];

// Paramètres du slider
const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    cssEase: "ease-in-out",
};

const Home = () => {
    return (
        <div className="w-full overflow-hidden max-w-full relative">
            <Slider {...settings}>
                {banners.map((banner, i) => (
                    <div
                        key={i}
                        className="relative w-full h-[600px] overflow-hidden"
                    >
                        <img
                            src={banner.img}
                            alt={banner.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/50 z-10"/>

                        <div
                            className="relative z-20 flex flex-col items-center justify-center text-center h-full px-6 md:px-20 text-white space-y-6">
                            <h1 className="text-4xl md:text-5xl font-extrabold">{banner.title}</h1>
                            <p className="text-base md:text-lg max-w-2xl text-gray-100">{banner.desc}</p>
                            <button
                                className="bg-white text-teal-700 px-6 py-3 rounded-xl font-semibold hover:bg-teal-100 transition-all shadow-md hover:scale-105 duration-300">
                                Découvrir Plus
                            </button>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>

    );
};

export default Home;
