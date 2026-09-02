import { useState, useRef, useEffect } from "react";
import { HexColorPicker } from "react-colorful";
import "./ColorPickerField.css";

interface ColorPickerFieldProps {
    color: string;
    onChange: (color: string) => void;
}

const ColorPickerField: React.FC<ColorPickerFieldProps> = ({ color, onChange }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="color-picker-field">
            <button
                type="button"
                className="color-picker-swatch"
                style={{ backgroundColor: color }}
                onClick={() => setIsOpen(!isOpen)}
            />
            {isOpen && (
                <div ref={popoverRef} className="color-picker-popover">
                    <HexColorPicker color={color} onChange={onChange} />
                </div>
            )}
        </div>
    );
};

export default ColorPickerField;