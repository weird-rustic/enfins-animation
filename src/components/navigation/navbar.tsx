
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

import ThemeToggle from "@/components/theme/theme-toggle";
import styles from "./navbar.module.scss";

const navigation = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    return (
        <div className={styles.navigation}>
            <nav
                id="mobile-navigation"
                className={`${styles.links} ${mobileOpen ? styles.mobileOpen : ""}`}
                aria-label="Main navigation"
            >
                {navigation.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={styles.navLink}
                        onClick={closeMobileMenu}
                    >
                        {item.label}
                    </Link>
                ))}

                <Link
                    href="/contact"
                    className={styles.mobileContact}
                    onClick={closeMobileMenu}
                >
                    Contact us
                </Link>
            </nav>

            <div className={styles.actions}>
                <ThemeToggle />

                <Link href="/request-consultation" className={styles.consultation}>
                    Let&apos;s talk
                    <ChevronDown size={15} />
                </Link>

                <button
                    type="button"
                    className={styles.menuButton}
                    onClick={() => setMobileOpen((open) => !open)}
                    aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-navigation"
                >
                    {mobileOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </div>
        </div>
    );
}
