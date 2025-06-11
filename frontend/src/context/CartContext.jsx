// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);

    const updateCartCount = async () => {
        const token = localStorage.getItem("token");
        const cartId = localStorage.getItem("panierId");

        if (!token || !cartId) return;

        try {
            const res = await axios.get(`http://localhost:9097/carts/${cartId}/my-cart`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const items = res.data.data.lignePaniers || [];
            setCartCount(items.length);
        } catch (err) {
            console.error("Erreur updateCartCount :", err);
        }
    };

    useEffect(() => {
        updateCartCount();
    }, []);

    return (
        <CartContext.Provider value={{ cartCount, updateCartCount }}>
            {children}
        </CartContext.Provider>
    );
};
