import React from 'react'
import '@/styles/App.css'

import LoginPage from './pages/loginPage/LoginPage';
import ShopPage from './pages/shopPage/ShopPage';
import { token } from "@/api/api"

const App: React.FC = () => {
    if (token) return <ShopPage />;
    else return <LoginPage />; 
}

export default App
