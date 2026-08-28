import { ApiGroupUser, ApiGroupMember } from '../schemas/api'; 


export function groupMemberAdapter(apiGroupMember: ApiGroupMember): User {
    return {
        id: String(apiGroupMember.id),
        firstName: apiGroupMember.firstName,
        lastName: apiGroupMember.lastName,
        name: `${apiGroupMember.firstName} ${apiGroupMember.lastName}`,
        nick: apiGroupMember.nick,
        icon: apiGroupMember.avatarUrl,
        balance: apiGroupMember.balance,
        externalId: apiGroupMember.externalId ? String(apiGroupMember.externalId) : "fasdfasdfasdf444444444"
    };
}