import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import api from '@/api/api'


interface CartContextType {
    payingUser: User | null;
    setPayingUser: React.Dispatch<React.SetStateAction<User | null>>;
    cart: Item[];
    setCart: React.Dispatch<React.SetStateAction<Item[]>>;
    addItemToCart: (item: Item) => void;
    purchaseCart: () => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [ payingUser, setPayingUser ] = useState<User | null>(null);
    const [ cart, setCart ] = useState<Item[]>([]);

    const addItemToCart = (item: Item) => {
        setCart(prevCart => [...prevCart, item]);
    }

    const purchaseCart = async (): Promise<boolean> => {
        if (!payingUser) {
            return false;
        }
        const success: boolean = await api.makePurchase(payingUser.id, cart)
        return success;
    }



    return (
        <CartContext.Provider value={{ 
            payingUser,
            setPayingUser,
            cart,
            setCart,
            addItemToCart,
            purchaseCart
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = (): CartContextType => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};