import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";

import "./input.css";

type InputProps = {
    placeholder?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "size">;

function Input({
                   placeholder = "Search materials...",
                   className = "",
                   type = "text",
                   ...rest
               }: InputProps) {
    return (
        <div className="input-container">
            <Search
                size={18}
                aria-hidden="true"
                color="var(--text-secondary)"
                className="input-icon"
            />
            <div className="input-area">
                <input
                    type={type}
                    placeholder={placeholder}
                    className={`input-field ${className}`.trim()}
                    {...rest}
                />
            </div>
        </div>
    );
}

export default Input;