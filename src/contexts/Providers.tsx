import { CartProvider } from '@/contexts/CartContext';

const Providers: React.FC<{children: React.ReactNode}> = ({ children }) => {
    return (
        <CartProvider>
                {children}
        </CartProvider>
    )
}

export default Providers;
