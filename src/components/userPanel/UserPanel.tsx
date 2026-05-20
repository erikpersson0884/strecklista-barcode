import React, { useState, useEffect } from 'react'
import './UserPanel.css'
import api from '@/api/api'
import { useCartContext } from '@/contexts/CartContext'

import { mockUsers } from '@/data/mockData'

interface UserListItemProps {
    user: User;
    setPayingUser: React.Dispatch<React.SetStateAction<User | null>>;
}
const UserListItem: React.FC<UserListItemProps> = ({ user, setPayingUser }) => {
    return (
        <li className='user' key={user.id} onClick={() => setPayingUser(user)}>
            <div className='profile-image icon'>
                <img className='profile-image' src={user.avatarUrl} alt={user.nick} height={20} />
            </div>
            <div className='user-info'>
                <p>{user.nick}</p>
                <img className='barcode' src={user.barcode} alt={`${user.nick}'s barcode`} width={50} />
            </div>
        </li>
    )
}

const UserPanel: React.FC = () => {
    const { setPayingUser } = useCartContext();
    const [ users, setUsers ] = useState<User[]>([]);
    const [ barcode, setBarcode ] = useState<string>("");

    useEffect(() => {
        const fetchData = async () => {
            const usersData: User[] = await api.getUsers();
            setUsers(usersData);
        };

        // TODO: REMOVE THIS SOON AS VIABLE TESTING WITH REAL DATA IS POSSIBLE
        // fetchData();
        setUsers(mockUsers);
    }, []);
    
    // const handleScan = (e: React.KeyboardEvent<HTMLInputElement>) => {
    //     if (e.key === "!") {
    //         const user: User | undefined = users.find(u => u.id === Number(barcode)); // TODO: Adjust this to match how users are identified by barcode
    //         if (user) {
    //             setPayingUser(user);
    //             console.log("Selected user:", user.nick);
    //         }

    //         const matchingItem = inventory.find(i => String(i.id) === barcode); // TODO: Adjust this to match how items are identified by barcode

    //         if (matchingItem) {
    //             addItemToCart(matchingItem);
    //         } else {
    //             console.log("Product not found");
    //         }

    //         setBarcode(""); // reset input
    //     } 
    // };

    return (
        <div className='users-panel'>

            {/* <input
                type="text"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                onKeyDown={handleScan}
                placeholder="Scan barcode..."
                autoFocus
            /> */}

            <h2>Användare</h2>
            <ul className='users'>
                {users.filter(user => ( user.barcode)).map(user => (
                    <UserListItem key={user.id} user={user} setPayingUser={setPayingUser} />
                ))}
            </ul>
        </div>
    )
}

export default UserPanel;
