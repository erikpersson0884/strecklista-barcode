import React, { useState, useEffect } from 'react'
import './UserPanel.css'
import { useCartContext } from '@/contexts/CartContext'
import { useUserContext } from '@/contexts/UserContext'
import Barcode from "react-barcode";

interface UserListItemProps {
    user: User;
    setPayingUser: React.Dispatch<React.SetStateAction<User | null>>;
}
const UserListItem: React.FC<UserListItemProps> = ({ user, setPayingUser }) => {
    return (
        <li className='user' key={user.id} onClick={() => setPayingUser(user)}>

            {/* <div className='user-info'>
                <p>{user.nick}</p>
                <img className='barcode' src={user.icon} alt={`${user.nick}'s barcode`} width={50} />
            </div> */}
            <Barcode
                value={user.externalId || "missing externalId"}
                format="CODE128"
                // background="transparent"
                // lineColor="#fff"
                text={user.nick}
                height={40}
            />
        </li>
    )
}

const UserPanel: React.FC = () => {
    const { setPayingUser } = useCartContext();
    const { users } = useUserContext();

    return (
        <ul className='user-panel panel'>
            {users.filter(user => (user)).map(user => (
                <UserListItem key={user.id} user={user} setPayingUser={setPayingUser} />
            ))}
        </ul>
    )
}

export default UserPanel;
