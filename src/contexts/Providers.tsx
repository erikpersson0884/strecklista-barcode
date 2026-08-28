import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { InventoryProvider } from '@/contexts/InventoryContext';
import { UserProvider } from '@/contexts/UserContext';
import { ModalProvider } from '@/contexts/ModalContext';

const Providers: React.FC<{children: React.ReactNode}> = ({ children }) => {
    return (
        <AuthProvider>
            <UserProvider>
                <InventoryProvider>
                        <CartProvider>
                                <ModalProvider>
                                    {children}
                                </ModalProvider>
                        </CartProvider>
                </InventoryProvider>
            </UserProvider>
        </AuthProvider>
    )
}

export default Providers;
