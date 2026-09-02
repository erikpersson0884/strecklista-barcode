import React from "react";
import "./SettingsPage.css";

import ItemManager from "@/components/itemManager/ItemManager";
import StyleManager from "@/components/styleManager/StyleManager";


const SettingsPage: React.FC = () => {
    return (
        <div className="settings-page page">
            <header>
                <h1>Inställningar</h1>
                <p className="sub-text">Här kan du ändra inställningarna</p>
            </header>
            <ItemManager />
            <StyleManager />
        </div>
    );
}

export default SettingsPage;
