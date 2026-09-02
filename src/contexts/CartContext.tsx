import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import transactionsApi from '@/api/transactionsApi'
import { useNotificationContext } from './NotificationContext';


interface CartContextType {
    payingUser: User | null;
    setPayingUser: React.Dispatch<React.SetStateAction<User | null>>;
    cart: ItemInCart[];
    addItemToCart: (item: Item) => void;
    emptyCart: () => void;
    purchaseCart: () => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { notify } = useNotificationContext();

    const [ payingUser, setPayingUser ] = useState<User | null>(null);
    const [ cart, setCart ] = useState<ItemInCart[]>([]);

    const addItemToCart = (item: Item) => {
        const newCart = [...cart];
        const existingItemIndex = newCart.findIndex(cartItem => cartItem.id === item.id);
        if (existingItemIndex !== -1) {
            newCart[existingItemIndex].quantity += 1;
        } else {
            newCart.push({ ...item, quantity: 1 });
        }
        setCart(newCart);
    }

    const purchaseCart = async (): Promise<boolean> => {
        if (!payingUser) throw new Error("No paying user set");
        if (cart.length === 0) throw new Error("Cart is empty");

        try {
            const newBalance: number = await transactionsApi.makePurchase(payingUser.id, cart);
            setCart([]);
            setPayingUser(null);
            notify('Köp Genomfört', 'success');
            return true;
        }
        catch (error: any) {
            console.error("Failed to buy Items:", error);
            return false
        }
    }

    const emptyCart = () => {
        setCart([]);
    }

    return (
        <CartContext.Provider value={{ 
            payingUser,
            setPayingUser,
            cart,
            emptyCart,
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