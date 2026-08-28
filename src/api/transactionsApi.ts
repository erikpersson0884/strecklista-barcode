import api from "./axiosInstance";
import { apiTransaction } from "../schemas/api";
import transactionAdapter from "../adapters/transactionAdapter";

const transactionsApi = {
    /**
     * Makes a purchase for a user.
     * @param {UserId} userId - The ID of the user making the purchase.
     * @param {ItemInCart[]} products - The products to be purchased.
     * @param {string} [comment] - An optional comment for the purchase.
     *
     * @returns {Promise<number>} A promise that resolves to the user's new balance.
     * @throws Will throw an error if the request fails.
     */
    makePurchase: async (userId: UserId, items: ItemInCart[], comment?: string): Promise<number> => {
        try {
            const apiItems = items.map(transactionAdapter.ItemInCartToApiItems);
            const response = await api.post("/group/purchase", { 
                userId: Number(userId), 
                clientId: 1,
                items: apiItems,
                comment,
            });
            const newBalance: number = response.data.data.balance;
            return newBalance; // Return true if the request succeeds
        } catch (error) {
            console.error("Failed to make purchase:", error);
            throw error; // Re-throw the error to ensure the function does not return undefined
        }
    },
};

export default transactionsApi;
