import React, { createContext, useState, useCallback, useEffect, useMemo } from 'react';

const STORAGE_KEY = 'darom_cart';

const readCartFromStorage = () => {
    if (typeof window === 'undefined') return [];
    try {
        const localData = window.localStorage.getItem(STORAGE_KEY);
        if (!localData) return [];
        const parsed = JSON.parse(localData);
        return Array.isArray(parsed)
            ? parsed.filter((item) => item && item.id !== undefined)
            : [];
    } catch (error) {
        console.error('Error leyendo la lista de cotización del localStorage:', error);
        return [];
    }
};

export const CartContext = createContext({
    cart: [],
    addToCart: () => {},
    removeFromCart: () => {},
    updateQuantity: () => {},
    clearCart: () => {},
    totalItems: 0,
    totalPrice: 0
});

export const CartProvider = ({ children }) => {
    // 1. Inicializamos leyendo localStorage de forma segura (compatible con pre-render)
    const [cart, setCart] = useState(readCartFromStorage);

    // 2. Guardamos cambios con protección frente a modo privado o límites de cuota
    useEffect(() => {
        if (typeof window === 'undefined') return;
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (error) {
            console.error('Error guardando la lista de cotización en localStorage:', error);
        }
    }, [cart]);

    // 3. Sincronización automática si el usuario tiene el sitio abierto en más de una pestaña
    useEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const handleStorageChange = (event) => {
            if (event.key === STORAGE_KEY) {
                setCart(readCartFromStorage());
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Añadir material limpiando propiedades internas de UI (ej. _subrubroKey)
    const addToCart = useCallback((item) => {
        if (!item || item.id === undefined) return;

        const cleanItem = { ...item };
delete cleanItem._subrubroKey;
        const qtyToAdd = Math.max(1, parseInt(cleanItem.quantity, 10) || 1);

        setCart((prevCart) => {
            const existingItemIndex = prevCart.findIndex(
                (cartItem) => cartItem.id === cleanItem.id
            );

            if (existingItemIndex >= 0) {
                const updatedCart = [...prevCart];
                const currentQty = Math.max(
                    1,
                    parseInt(updatedCart[existingItemIndex].quantity, 10) || 1
                );
                updatedCart[existingItemIndex] = {
                    ...updatedCart[existingItemIndex],
                    quantity: currentQty + qtyToAdd
                };
                return updatedCart;
            }

            return [
                ...prevCart,
                {
                    ...cleanItem,
                    quantity: qtyToAdd
                }
            ];
        });
    }, []);

    // Eliminar aceptando tanto el objeto completo como el id directo
    const removeFromCart = useCallback((itemOrId) => {
        const targetId =
            typeof itemOrId === 'object' && itemOrId !== null ? itemOrId.id : itemOrId;
        if (targetId === undefined) return;

        setCart((prevCart) => prevCart.filter((cartItem) => cartItem.id !== targetId));
    }, []);

    // Actualizar cantidad de un material específico
    const updateQuantity = useCallback((itemId, newQuantity) => {
        const quantity = Math.max(1, parseInt(newQuantity, 10) || 1);
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
            )
        );
    }, []);

    // Vaciar lista completa
    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    // Memorizamos el contexto para evitar re-renderizados innecesarios
    const contextValue = useMemo(() => {
        const totalItems = cart.reduce(
            (total, item) => total + (parseInt(item.quantity, 10) || 1),
            0
        );
        const totalPrice = cart.reduce(
            (total, item) =>
                total + (Number(item.price) || 0) * (parseInt(item.quantity, 10) || 1),
            0
        );

        return {
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice
        };
    }, [cart, addToCart, removeFromCart, updateQuantity, clearCart]);

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};