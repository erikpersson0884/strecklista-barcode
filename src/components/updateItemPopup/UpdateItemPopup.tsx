import React from 'react';
import ActionPopupWindow from '@/components/actionPopupWindow/ActionPopupWindow';

import { useInventoryContext } from '@/contexts/InventoryContext';
import { useModalContext } from '@/contexts/ModalContext';

interface UpdateItemPopupProps {
    item: Item;
}

const UpdateItemPopup: React.FC<UpdateItemPopupProps> = ({item}) => {
    const { updateItem, items } = useInventoryContext();
    const { closeModal } = useModalContext();

    const [ newExternalId, setNewExternalId] = React.useState<string>(item.externalId || '');

    const handleUpdateItem = async () => {
        // if (newExternalId.trim() === '' ) {
        //     notify('Det angivna id:t är tomt', 'error');
        // } else if (newExternalId === item.externalId) {
        //     console.log(item.externalId);
        //     notify('Det nya Externa ID:t är samma som det gamla.', 'error');
        // } else if (items.some((existingItem) => existingItem.externalId === newExternalId)) {
        //     notify('Det angivna id:t används redan av en annan vara.', 'error');
        // } else {
            const newItem: Partial<Item> = { externalId: newExternalId };

            const success = await updateItem(item.id, newItem);
            if (success) closeModal();
        // }
    }


    return (
        <ActionPopupWindow
            title="Uppdatera Vara"
            acceptButtonText="Uppdatera"
            onAccept={handleUpdateItem}
        >
            <label htmlFor="externalId">Extern ID:</label>
            <input
                type="text"
                id="externalId"
                value={newExternalId}
                onChange={(e) => setNewExternalId(e.target.value)}
            />
        </ActionPopupWindow>
    );
};

export default UpdateItemPopup;
