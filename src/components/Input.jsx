import { useState } from "react";

export default function Input({
    label,
    name,
    type = "text",
    value,
    onChange,
    required = true,
}) {
    const [focus, setFocus] = useState(false);

    return (
        <div className="relative mb-5">
            <input
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                required={required}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(value ? true : false)}
                className="w-full border rounded-lg px-3 pt-5 pb-2 outline-none"
            />

            <label
                className={`absolute left-3 transition-all bg-white px-1 text-gray-500
        ${focus || value ? "-top-2 text-xs text-purple-600" : "top-3 text-sm"}
        `}
            >
                {label} {required && (focus || value) && <span className="text-red-500">*</span>}
            </label>
        </div>
    );
}