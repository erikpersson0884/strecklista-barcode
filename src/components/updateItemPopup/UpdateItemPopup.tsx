import React from 'react';
import ActionPopupWindow from '@/components/actionPopupWindow/ActionPopupWindow';

import { useInventoryContext } from '@/contexts/InventoryContext';
import { useModalContext } from '@/contexts/ModalContext';

interface UpdateItemPopupProps {
    item: Item;
}

const UpdateItemPopup: React.FC<UpdateItemPopupProps> = ({item}) => {
    const { updateItem } = useInventoryContext();
    const { closeModal } = useModalContext();

    const [ newExternalId, setNewExternalId] = React.useState<string>((item.externalId || '').replace(/!/g, ''));

    const handleUpdateItem = async () => {
        const newItem: Partial<Item> = { externalId: newExternalId, internalPrice: item.internalPrice };

        const success = await updateItem(item.id, newItem);
        if (success) closeModal();
    }


    return (
        <ActionPopupWindow
            title={"Uppdatera: " + item.name}
            acceptButtonText="Uppdatera"
            onAccept={handleUpdateItem}
        >
            <label htmlFor="externalId">Extern ID:</label>
            <input
                type="text"
                id="externalId"
                value={newExternalId}
                onChange={(e) => setNewExternalId(e.target.value.replace(/!/g, ''))}
            />
        </ActionPopupWindow>
    );
};

export default UpdateItemPopup;
