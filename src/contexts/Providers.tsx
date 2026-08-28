import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { InventoryProvider } from '@/contexts/InventoryContext';
import { UserProvider } from '@/contexts/UserContext';
import { ModalProvider } from '@/contexts/ModalContext';
import { NotificationProvider } from '@/contexts/NotificationContext';

const Providers: React.FC<{children: React.ReactNode}> = ({ children }) => {
    return (
        <NotificationProvider>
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
        </NotificationProvider>
    )
}

export default Providers;
