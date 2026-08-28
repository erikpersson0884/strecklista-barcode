import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import userApi from '../api/userApi.ts';
import { useAuth } from './AuthContext';


interface UserContextType {
    isLoadingUsers: boolean;
    users: User[];
    getUserFromUserId: (userId: UserId) => User;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuth();

    const [ isLoadingUsers, setIsLoadingUsers ] = useState<boolean>(true);
    const [ users, setUsers ] = useState<User[]>([]);
    
    const fetchUsers = async () => {
        try {
            const fetchedUsers = await userApi.getUsers();
            setUsers(fetchedUsers);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        }
    };

    useEffect(() => {
        if (!isAuthenticated) return;

        const fetchData = async () => {
            setIsLoadingUsers(true);
            await fetchUsers();
            setIsLoadingUsers(false);
        };

        fetchData();
    }, [isAuthenticated]);

    const getUserFromUserId = (userId: UserId): User => {
        const user = users.find((user) => user.id === userId);
        if (!user) throw new Error(`User with id ${userId} not found`);
        return user;
    }


    return (
        <UserContext.Provider value={{ 
            isLoadingUsers, 
            users, 
            getUserFromUserId 
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUserContext = (): UserContextType => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUsers must be used within a UsersProvider');
    }
    return context;
};