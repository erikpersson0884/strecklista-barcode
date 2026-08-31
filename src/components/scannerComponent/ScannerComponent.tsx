import React, { useState, useEffect, useRef } from 'react';
import { useCartContext } from '@/contexts/CartContext';
import { useUserContext } from '@/contexts/UserContext';
import { useInventoryContext } from '@/contexts/InventoryContext';

const ScannerComponent: React.FC = () => {
    const { setPayingUser, addItemToCart, purchaseCart, payingUser, cart } = useCartContext();
    const { users } = useUserContext();
    const { items: inventory } = useInventoryContext();

    const [ barcode, setBarcode ] = useState<string>("");
    const inputRef = useRef<HTMLInputElement>(null);
    const [ scanningCooldown, setScanningCooldown ] = useState<boolean>(false);


    const handleScan = () => {
        if (scanningCooldown) return;
        const cleanedBarcode = barcode.replace(/!/g, "");
        
        const matchingItem = inventory.find(
            i => String(i.externalId) === cleanedBarcode
        );
        const matchingUser = users.find(
            u => String(u.externalId) === cleanedBarcode
        );

        if (matchingItem) {
            addItemToCart(matchingItem);
        } else if (matchingUser) {
            console.log(`User found: ${matchingUser.nick}`);
            setPayingUser(matchingUser);
        } else if (cleanedBarcode === "checkout" && payingUser !== null && cart.length > 0) {
            purchaseCart();
        } else {
            return;
        }
        setBarcode("");
        setScanningCooldown(true);
        setTimeout(() => {
            setScanningCooldown(false)
            setBarcode("");
        }, 1000);
        
    };

    useEffect(() => {
        if (barcode.length > 0) {
            handleScan();
        }
    }, [barcode]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleBlur = () => {
        requestAnimationFrame(() => {
        if (document.activeElement === document.body) {
            inputRef.current?.focus();
        }
        });
    };

    return (
        <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="Scan barcode..."
            autoFocus
            ref={inputRef}
            onBlur={handleBlur}
        /> 
    );

}

export default ScannerComponent;
