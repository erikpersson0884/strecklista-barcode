import React from 'react'
import '@/styles/App.css'

import LoginPage from '@/pages/loginPage/LoginPage';
import ShopPage from '@/pages/shopPage/ShopPage';
import Header from '@/layout/header/Header';
import Footer from '@/layout/footer/Footer';
import { token } from "@/api/axiosInstance"
import Providers from '@/contexts/Providers';

const App: React.FC = () => {
    return (
        <Providers>
            <Header />
            {token ? <ShopPage /> : <LoginPage />}
            <Footer />
        </Providers>
    )
}

export default App
