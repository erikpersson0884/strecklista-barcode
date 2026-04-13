import React, { useState, useEffect } from 'react'
import api from '@/api/api'

const ShopPage: React.FC = () => {
    const [ users, setUsers ] = useState<User[]>([]);
    const [ inventory, setInventory ] = useState<Item[]>([]);
    const [ cart, setCart ] = useState<Item[]>([]);
    const [ selectedUser, setSelectedUser ] = useState<User | null>(null);
    const [ errorText, setErrorText ] = useState<string>("");
    const [ barcode, setBarcode ] = useState<string>("");

    useEffect(() => {
        const fetchData = async () => {
            const usersData: User[] = await api.getUsers();
            const inventoryData: Item[] = await api.getInventory();
            setUsers(usersData);
            setInventory(inventoryData);
        };
        fetchData();
    }, []);

    const addItemToCart = (item: Item) => {
        setCart(prevCart => [...prevCart, item]);
    }

    const handleScan = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "!") {
            const user: User | undefined = users.find(u => u.id === Number(barcode)); // TODO: Adjust this to match how users are identified by barcode
            if (user) {
                setSelectedUser(user);
                console.log("Selected user:", user.nick);
            }

            const matchingItem = inventory.find(i => String(i.id) === barcode); // TODO: Adjust this to match how items are identified by barcode

            if (matchingItem) {
                addItemToCart(matchingItem);
            } else {
                console.log("Product not found");
            }

            setBarcode(""); // reset input
        } 
    };

    const purchaseCart = async () => {
        if (!selectedUser) {
            setErrorText("Please select a user before making a purchase.");
            return;
        }
        const success: boolean = await api.makePurchase(selectedUser.id, cart)
        if (success) {
            setCart([]);
            setErrorText("");
        } else setErrorText("Purchase failed. Please try again.");
    }

    return (
        <div>
            <div className='users'>

                <input
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    onKeyDown={handleScan}
                    placeholder="Scan barcode..."
                    autoFocus
                />

                <h2>Users</h2>
                <ul>
                    {users.map(user => (
                        <li key={user.id}>{user.nick}</li>
                    ))}
                </ul>
            </div>

            <div className='shopping-cart'>
                <h2>Shopping Cart</h2>
                <ul>
                    {cart.map(item => (
                        <li key={item.id}>{item.displayName}</li>
                    ))}
                </ul>

                <p>Streckas på: <span>{selectedUser ? selectedUser.nick : "Ingen"}</span></p>

                <button onClick={purchaseCart} disabled={selectedUser == null}>Clear Cart</button>

                {errorText && <p className='error'>{errorText}</p>}
            </div>
        </div>
    );
}

export default ShopPage;
