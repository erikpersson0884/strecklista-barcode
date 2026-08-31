import { createContext, useState, useContext, ReactNode } from 'react';
import inventoryApi from '@/api/inventoryApi';
import { useEffect } from 'react';
import { useAuth } from './AuthContext';
import { ApiItem } from '@/schemas/api';
import { useNotificationContext } from './NotificationContext';


interface InventoryContextProps {
    isLoadingInventory: boolean;
    items: Item[];
    addItem: (displayName: string, internalPrice: number, icon?: string) => Promise<boolean>;
    updateItem: (itemId: Id, updatedItem: Partial<Item>) => Promise<boolean>;
    deleteItem: (id: Id) => Promise<boolean>;
    refillItem: (id: Id, amount: number) => Promise<boolean>;
    getItemById: (id: Id) => Item;
}

const InventoryContext = createContext<InventoryContextProps | undefined>(undefined);

export const InventoryProvider = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated, isLoggingIn } = useAuth();
    const { notify } = useNotificationContext();

    const [ isLoadingInventory, setIsLoadingInventory ] = useState<boolean>(true);
    const [ items, setItems ] = useState<Item[]>([]);

    const fetchInventory = async () => {
        if (isLoggingIn || !isAuthenticated) return;

        try {
            const newItems: Item[] = await inventoryApi.getInventory();
            setItems(newItems);
        } catch (error) {
            console.error('Failed to fetch inventory', error);
        }
    };

    useEffect( () => {
        const getInventory = async () => {
            setIsLoadingInventory(true);
            await fetchInventory();
            setIsLoadingInventory(false);
        }
        if (!isAuthenticated) return;
        getInventory();

    }, [isAuthenticated, isLoggingIn]);


    const getItemById = (id: Id): Item => {
        const item = items.find(item => item.id === id);
        if (!item) throw new Error(`Item with id ${id} not found (in inventory context)`);
        return item;
    };

    const addItem = async (
        displayName: string, 
        internalPrice: number, 
        icon?: string
    ): Promise<boolean> => {
        
        const prices = [{
            displayName: "Internt",
            price: internalPrice
        }];
        try {
            const success: boolean = await inventoryApi.addItem(displayName, prices, icon);
            fetchInventory();
            notify(`Vara "${displayName}" har lagts till i inventariet.`, 'success');
            return success;
        } catch (error) {
            console.error('Failed to add item', error);
            return false;
        }
    };

    const updateItem = async (itemId: Id, updatedItem: Partial<Item>): Promise<boolean> => {
        if (!updatedItem.id) throw new Error('Item ID is required for update');

        const existingItem = items.find(item => item.id === updatedItem.id)
        if (!existingItem) {
            notify(`Vara med id "${updatedItem.id}" hittades inte i inventariet.`, 'error');
            return false;
        }

        const itemHasChanged = Object.keys(updatedItem).some(key => { // Check if any property has changed
            return updatedItem[key as keyof Item] !== existingItem[key as keyof Item];
        });

        if (itemHasChanged) {
            const success = await inventoryApi.updateItem(itemId, updatedItem);
            fetchInventory();
            notify(`Vara "${updatedItem.name}" har uppdaterats.`, 'success');
            return success;
        } else {
            notify(`Inga ändringar att uppdatera för vara "${updatedItem.name}".`, 'info');
            return false;
        }
    };

    const refillItem = async (id: Id, amount: number): Promise<boolean> => {
        const item = items.find(item => item.id === id);
        if (!item) throw new Error('Item not found');

        const success = await inventoryApi.refillItem(id, amount);
        if (success) {
            fetchInventory();
            notify(`Vara "${item.name}" har fyllts på med ${amount}.`, 'success');
        }
        return success;
    }

    const deleteItem = async (id: Id): Promise<boolean> => {
        if (!items.some(item => item.id === id)) throw new Error('Item not found');
        try {
            await inventoryApi.deleteItem(id);
            fetchInventory();
            notify('Vara har tagits bort från inventariet.', 'success');
            return true;
        } catch (error) {
            console.error('Failed to delete item', error);
            notify('Misslyckades med att ta bort vara.', 'error');
            return false;
        }
    }

    return (
        <InventoryContext.Provider value={{ 
            isLoadingInventory, 
            items, 
            addItem, 
            updateItem, 
            deleteItem, 
            refillItem,
            getItemById
        }}>
            {children}
        </InventoryContext.Provider>
    );
};

export const useInventoryContext = () => {
    const context = useContext(InventoryContext);
    if (!context) {
        throw new Error('useInventory must be used within an InventoryProvider');
    }
    return context;
};

