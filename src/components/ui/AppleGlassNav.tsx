"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type NavItem = {
    name: string;
    href: string;
};

interface NavProps {
    items: NavItem[];
    className?: string;
}

export const AppleGlassNav = ({ items, className }: NavProps) => {
    const [active, setActive] = useState(items[0].name);
    const reduce = useReducedMotion();

    return (
        <nav
            aria-label="Primary"
            className={cn(
                "flex gap-1 rounded-full border border-ink/10 bg-white/75 p-1 backdrop-blur-md",
                className,
            )}
        >
            {items.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setActive(item.name)}
                    aria-current={active === item.name ? "true" : undefined}
                    className={cn(
                        "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
                        active === item.name ? "text-ink" : "text-ink/60 hover:text-ink",
                    )}
                >
                    {active === item.name && (
                        <motion.span
                            layoutId="glass-active"
                            className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(12,31,24,0.1)]"
                            transition={
                                reduce
                                    ? { duration: 0 }
                                    : { type: "spring", bounce: 0, duration: 0.4 }
                            }
                        />
                    )}
                    <span className="relative z-10">{item.name}</span>
                </a>
            ))}
        </nav>
    );
};
