import React from 'react';
import './ItemManager.css';

import { useInventoryContext } from '@/contexts/InventoryContext';
import { useModalContext } from '@/contexts/ModalContext';
import UpdateItemPopup from '@/components/updateItemPopup/UpdateItemPopup';


const ItemManager: React.FC = () => {
    const { items, addItem } = useInventoryContext();
    const { openModal } = useModalContext();

    const openItemModal = (item: Item) => {
        openModal(<UpdateItemPopup item={item} />);
    };

    return (
        <div className="item-manager manager">
            <h1>Item Manager</h1>
            <ul>
                {items.map((item, index) => (
                    <li key={index} onClick={() => openItemModal(item)}>{item.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default ItemManager;
