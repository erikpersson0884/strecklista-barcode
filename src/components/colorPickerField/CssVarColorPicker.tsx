import { useState, useEffect, useRef } from "react";
import ColorPickerField from "./ColorPickerField";

interface CssVarColorPickerProps {
    cssVariable: string; // e.g. "--background-color" or "backgroundColor"
    defaultColor?: string;
    label?: string;
}

const isCustomProperty = (name: string): boolean => name.startsWith("--");

const readCssVar = (cssVariable: string, defaultColor: string): string => {
    let value: string;
    if (isCustomProperty(cssVariable)) {
        value = getComputedStyle(document.documentElement)
            .getPropertyValue(cssVariable)
            .trim();
    } else {
        value = (document.documentElement.style as any)[cssVariable];
    }
    return value || defaultColor;
};

const CssVarColorPicker: React.FC<CssVarColorPickerProps> = ({
    cssVariable,
    defaultColor = "#09cdda",
    label = "Color",
}) => {
    // Lazy initializer: runs once, synchronously, during first render — before paint.
    const [color, setColor] = useState<string>(() =>
        readCssVar(cssVariable, defaultColor)
    );

    // Track whether this is the very first render, so we don't write the
    // value straight back to the DOM immediately after reading it.
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return; // skip writing on mount — color already matches the CSS
        }

        // User picked a new color — apply it.
        if (isCustomProperty(cssVariable)) {
            document.documentElement.style.setProperty(cssVariable, color);
        } else {
            (document.documentElement.style as any)[cssVariable] = color;
        }
    }, [color, cssVariable]);

    return (
        <div className="css-var-color-picker">
            <label>{label}:</label>
            <ColorPickerField color={color} onChange={setColor} />
        </div>
    );
};

export default CssVarColorPicker;