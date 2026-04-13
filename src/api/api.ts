import axiosInstance from "./axiosInstance";


const api = {
    getUsers: async (): Promise<User[]> => {
        const response = await axiosInstance.get("/group");
        const users = response.data.data.members;
        return users;
    },

    getInventory: async (): Promise<Item[]> => {
        const response = await axiosInstance.get("/group/item");
        const items = response.data.data.items;
        return items;
    },

    makePurchase: async (userId: Id, items: Item[], comment?: string): Promise<boolean> => {
        try {
            const response = await axiosInstance.post("/group/purchase", { 
                userId, 
                items: items,
                comment,
            });
            return true;
        } catch (error) {
            console.error("Failed to make purchase:", error);
            return false;
        }
    },
}

export default api;
