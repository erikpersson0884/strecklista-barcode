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
        <li className='user-item' key={user.id} onClick={() => setPayingUser(user)}>
            <Barcode
                value={user.externalId || "missing externalId"}
                format="CODE128"
                className="barcode"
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
        <div className='user-panel-container'>
            <p className='section-label'>STRÄCKA PÅ VEM?</p>
            <ul className='user-panel panel'>
                {users.filter(user => (user)).map(user => (
                    <UserListItem key={user.id} user={user} setPayingUser={setPayingUser} />
                ))}
            </ul>
        </div>
    )
}

export default UserPanel;
