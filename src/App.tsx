import React from 'react'
import '@/styles/App.css'

import LoginPage from '@/pages/loginPage/LoginPage';
import ShopPage from '@/pages/shopPage/ShopPage';
import Header from '@/layout/header/Header';
import { useAuth } from '@/contexts/AuthContext';

const App: React.FC = () => {
    const { isAuthenticated } = useAuth();
    return (
        <>
            <Header />
            {isAuthenticated ? <ShopPage /> : <LoginPage />}
        </>
    )
}

export default App
