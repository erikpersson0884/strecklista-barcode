import React, { useState, useEffect } from 'react'
import './ShopPage.css'
import CartPanel from '@/components/cartPanel/CartPanel'
import UserPanel from '@/components/userPanel/UserPanel'

import { mockItems, mockUsers } from '@/data/mockData'


const ShopPage: React.FC = () => {
    return (
        <div className='shop-page page'>
            <UserPanel />
            <CartPanel />
        </div>
    );
}

export default ShopPage;
