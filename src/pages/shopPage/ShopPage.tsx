import React, { useState, useEffect } from 'react'
import './ShopPage.css'
import CartPanel from '@/components/cartPanel/CartPanel'
import UserPanel from '@/components/userPanel/UserPanel'
import InventoryPanel from '@/components/inventoryPanel/InventoryPanel'
import Footer from '@/layout/footer/Footer';

const ShopPage: React.FC = () => {
    return (
        <div className='shop-page page'>
            <div className='left-panel'>
                <UserPanel />
                <InventoryPanel />
                <Footer />
            </div>

            <CartPanel />
        </div>
    );
}

export default ShopPage;
