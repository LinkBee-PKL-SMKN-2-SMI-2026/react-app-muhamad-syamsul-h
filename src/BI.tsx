// nama BI = Basic Input, hehe :b

import React, { useState } from "react";

export default function BI() {
    const[text, setText] = useState<string>("");
    const handleberubah = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    return (
        <div className="p-4 mt-4 border rounded bg-gray-50">
            <label className="block text-sm font-medium mb-1">MENGETIK :</label>
            <input type="text" value={text} onChange={handleberubah} className="border p-2 rounded w-full"/>
            <p className="mt-2 text-gray-600"> hasil:{text}</p>
        </div>
    );
}