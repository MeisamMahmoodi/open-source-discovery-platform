"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function MobileMenu() {

    const [isOpen, setIsOpen] = useState(false);

    function toggleMenu() {
        setIsOpen(!isOpen)
    }

    return (
        <div>
            <button onClick={toggleMenu} className="md:hidden">
                {isOpen ? <X /> : <Menu />}
            </button>
        </div>
    )
}