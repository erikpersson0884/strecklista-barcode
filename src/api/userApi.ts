import api from "./axiosInstance";
import { groupMemberAdapter } from "../adapters/userAdapter";
import { apiGroupUser, apiGroupMember } from '../schemas/api'; 
import { z } from "zod";

export const usersApi = {
    getUsers: async (): Promise<User[]> => {
        const response = await api.get("/group");
        const parsed = z.array(apiGroupMember).safeParse(response.data.data.members);
        if (!parsed.success) {
            console.error("Zod: Unexpected /group members shape:", parsed.error.issues);
            throw new Error("Failed to parse group members");
        }
        return parsed.data.map(groupMemberAdapter);
    },

    getGroupInfo: async (): Promise<GroupInfo> => {
        const response = await api.get("/group");
        const groupInfo = response.data.data.group;
        return groupInfo;
    }
}

export default usersApi;
