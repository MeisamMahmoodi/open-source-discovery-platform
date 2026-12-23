"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "@/components/NavLinks";

export function MobileMenu() {

    const [isOpen, setIsOpen] = useState(false);

    function toggleMenu() {
        setIsOpen(!isOpen)
    }

    function closeMenu() {
        setIsOpen(false)
    }

    return (
        <div>
            <button onClick={toggleMenu} className="md:hidden flex min-h-11 min-w-11 items-center justify-center" aria-label="Menu" aria-expanded={isOpen}>
                {isOpen ? <X /> : <Menu />}
            </button>
            {isOpen && (
                <nav onClick={closeMenu} className="absolute right-6 top-full mt-2 flex flex-col items-start whitespace-nowrap rounded border border-black/10 bg-[var(--background)] px-6 py-2 shadow-md">
                    <NavLinks linkClassName="flex min-h-11 items-center"/>
                </nav>
            )}
        </div>
    )
}