import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute left-[-12px] top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 text-teal-600 hover:bg-teal-50 rounded-full shadow w-8 h-8 flex items-center justify-center"
    >
        <FaChevronLeft />
    </button>
);

const NextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute right-[-12px] top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 text-teal-600 hover:bg-teal-50 rounded-full shadow w-8 h-8 flex items-center justify-center"
    >
        <FaChevronRight />
    </button>
);

const AvisClientsHome = () => {
    const [avisList, setAvisList] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:9097/avis/all")
            .then(res => setAvisList(res.data || []))
            .catch(err => console.error("Erreur chargement avis:", err));
    }, []);

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16 relative">
            <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-700 mb-12">Avis Clients</h2>

            <Slider {...settings}>
                {avisList.map((avis) => (
                    <div key={avis.id} className="px-2">
                        <div className="bg-white border rounded shadow-sm hover:shadow-md transition-all p-5 flex flex-col h-full">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-bold text-gray-800 text-sm">Mr {avis.userGetDTO?.fullName}</h4>
                                <span className="text-[10px] text-gray-400">{new Date(avis.date).toLocaleDateString()}</span>
                            </div>

                            <div className="flex items-center mb-2 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar
                                        key={i}
                                        className={`text-sm ${i < avis.note ? "text-yellow-400" : "text-gray-300"}`}
                                    />
                                ))}
                                <span className="ml-2 text-xs bg-teal-100 text-teal-700 px-2 py-[2px] rounded font-semibold">{avis.note}/5</span>
                            </div>

                            <p className="text-sm text-gray-700 mb-8 ">"{avis.commentaire}"</p>

                            <div className="text-xs text-gray-500 mt-auto">
                                <div className="uppercase text-1xl tracking-wider text-teal-700 mb-1">Produit évalué :</div>
                                <div className="font-semibold text-1xl text-gray-800">{avis.produitDTO?.name}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default AvisClientsHome;
