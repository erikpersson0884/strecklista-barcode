import React, {FC, useEffect, useState} from 'react';
import "./StyleManager.css";
import CssVarColorPicker from "@/components/colorPickerField/CssVarColorPicker";

const StyleManager: FC = () => {

    const settings = [
        { cssVariable: "--background-color", label: "Background Color" },
        { cssVariable: "--text-color", label: "Text Color", defaultColor: "#c71010" },
        { cssVariable: "--contrast-color", label: "Primary Color" },
    ]

    return (
        <div>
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
