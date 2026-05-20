import React, { useState, useEffect } from 'react'
import './CartPanel.css'
import api from '@/api/api'
import placeholderItemIcon from '@/assets/placeholder-item.svg'
import { useCartContext } from '@/contexts/CartContext'

import { mockItems } from '@/data/mockData'


interface ItemInCartProps {
    item: Item & { count: number };
    index: number;
}
const ItemInCart: React.FC<ItemInCartProps> = ({item, index}) => {
    return (
        <li key={`${item.id}-${index}`}>
            <div className='item-icon icon'>
                <img src={item.icon !== "" ? item.icon : placeholderItemIcon} alt={item.displayName} height={20} />
            </div>

            <p>{item.displayName}</p>
            <p>{item.count}st</p>
        </li>
    )
}

const CartPanel: React.FC = () => {
    const { cart, purchaseCart, setCart, payingUser } = useCartContext();

    const [ errorText, setErrorText ] = useState<string>("");
    const [ inventory, setInventory ] = useState<Item[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const usersData: User[] = await api.getUsers();
            const inventoryData: Item[] = await api.getInventory();
            setInventory(inventoryData);
        };


        // TODO: REMOVE THIS AFTER TESTING
        // fetchData();
        setInventory(mockItems);
        setCart(mockItems.slice(0, 2));
    }, []);

    return (
        <div className='shopping-cart'>
            <h2>Kundvagn</h2>
            <ul>
                {cart.reduce((acc, item) => {
                    const existing = acc.find(i => i.id === item.id);
                    if (existing) {
                        existing.count++;
                    } else {
                        acc.push({ ...item, count: 1 });
                    }
                    return acc;
                }, [] as Array<Item & { count: number }>).map((item, index) => (
                    <ItemInCart key={`${item.id}-${index}`} item={item} index={index} />
                ))}
            </ul>

            <p>Streckas på: <span className='selected-user'>{payingUser ? payingUser.nick : "Ingen"}</span></p>

            <button className='checkout-button' onClick={purchaseCart} disabled={payingUser == null}>Strecka</button>

            {errorText && <p className='error'>{errorText}</p>}
        </div>
    )
}

export default CartPanel;
