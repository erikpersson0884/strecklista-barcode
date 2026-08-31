import React from 'react'
import '@/styles/App.css'

import LoginPage from '@/pages/loginPage/LoginPage';
import ShopPage from '@/pages/shopPage/ShopPage';
import SettingsPage from '@/pages/settingsPage/SettingsPage';

import ProtectedRoute from '@/components/protectedRoute/ProtectedRoute';

import Header from '@/layout/header/Header';
import { Routes, Route, Navigate } from 'react-router-dom';

const App: React.FC = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route element={<ProtectedRoute/>}>
                    <Route path="/" element={<ShopPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    )
}

export default App
