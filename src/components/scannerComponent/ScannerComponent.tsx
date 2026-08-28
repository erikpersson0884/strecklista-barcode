import React, { useState, useEffect } from 'react';
import { useCartContext } from '@/contexts/CartContext';
import { useUserContext } from '@/contexts/UserContext';
import { useInventoryContext } from '@/contexts/InventoryContext';

const ScannerComponent: React.FC = () => {
    const { setPayingUser, addItemToCart, purchaseCart } = useCartContext();
    const { users } = useUserContext();
    const { products: inventory } = useInventoryContext();

    const [ barcode, setBarcode ] = useState<string>("");



    const handleScan = () => {
        const cleanedBarcode = barcode.replace(/!/g, "");
        
        const matchingItem = inventory.find(
            i => String(i.externalId) === cleanedBarcode
        );
        const matchingUser = users.find(
            u => String(u.externalId) === cleanedBarcode
        );
            console.log(cleanedBarcode);

        if (matchingItem) {
            addItemToCart(matchingItem);
            setBarcode("");
        } else if (matchingUser) {
            console.log(`User found: ${matchingUser.nick}`);
            setPayingUser(matchingUser);
            setBarcode("");
        } else if (cleanedBarcode === "checkout") {
            purchaseCart();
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
