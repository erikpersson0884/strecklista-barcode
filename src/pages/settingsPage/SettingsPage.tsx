import React from "react";
import "./SettingsPage.css";
import "@/components/itemManager/ItemManager";
import ItemManager from "@/components/itemManager/ItemManager";


const SettingsPage: React.FC = () => {
    return (
        <div className="settings-page page">
            <header>
                <h1>Inställningar</h1>
                <p className="sub-text">Här kan du ändra inställningarna</p>
            </header>
            <ItemManager />
        </div>
    );
}

export default SettingsPage;
