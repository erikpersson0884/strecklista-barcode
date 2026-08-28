import React, { useState, useEffect } from 'react';
import { useCartContext } from '@/contexts/CartContext';
import { useUserContext } from '@/contexts/UserContext';
import { useInventoryContext } from '@/contexts/InventoryContext';

const ScannerComponent: React.FC = () => {
    const { setPayingUser, addItemToCart } = useCartContext();
    const { users } = useUserContext();
    const { products: inventory } = useInventoryContext();

    const [ barcode, setBarcode ] = useState<string>("");



    const handleScan = () => {
        const matchingItem = inventory.find(
            i => String(i.externalId) === barcode
        );
        users.map(user => {
            console.log(`User: ${user.name}, External ID: ${user.externalId}`);
        })
        const matchingUser = users.find(
            u => String(u.externalId) === barcode
        );

        if (matchingItem) {
            addItemToCart(matchingItem);
            setBarcode("");
        } else if (matchingUser) {
            setPayingUser(matchingUser);
            setBarcode("");
        }
    };

    useEffect(() => {
        if (barcode.length > 0) {
            handleScan();
        }
    }, [barcode]);


    return (
        <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="Scan barcode..."
            autoFocus
        /> 
    );

}

export default ScannerComponent;
