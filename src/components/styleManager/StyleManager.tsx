import React, {FC, useEffect, useState} from 'react';
import "./StyleManager.css";
import CssVarColorPicker from "@/components/colorPickerField/CssVarColorPicker";

const StyleManager: FC = () => {

    interface setting {
        cssVariable: string;
        label: string;
        defaultColor?: string;
    }

    const settings: setting[] = [
        { cssVariable: "--background-color", label: "Background Color" },
        { cssVariable: "--text-color", label: "Text Color" },
        { cssVariable: "--contrast-color", label: "Primary Color" },
        { cssVariable: "--secondary-contrast-color", label: "Secondary Color" },
    ]

    return (
        <div className="style-manager manager">
            <h1>Style Manager</h1>
            <ul>
                {settings.map((setting, index) => (
                    <li className="style-setting" key={index}>
                        <CssVarColorPicker
                            cssVariable={setting.cssVariable}
                            label={setting.label}
                            defaultColor={setting.defaultColor}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StyleManager;
