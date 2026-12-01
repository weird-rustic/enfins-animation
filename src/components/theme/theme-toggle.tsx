"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

import styles from "./theme-toggle.module.scss";

const subscribe = () => () => { };

export default function ThemeToggle() {
    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );

    const { theme, setTheme } = useTheme();

    const themes = [
        {
            value: "light",
            label: "Light theme",
            icon: Sun,
        },
        {
            value: "dark",
            label: "Dark theme",
            icon: Moon,
        },
        {
            value: "system",
            label: "System theme",
            icon: Monitor,
        },
    ] as const;

    return (
        <div
            className={styles.group}
            role="group"
            aria-label="Choose color theme"
        >
            {themes.map((item) => {
                const Icon = item.icon;
                const isActive = mounted && theme === item.value;

                return (
                    <button
                        key={item.value}
                        type="button"
                        className={`${styles.toggle} ${isActive ? styles.active : ""
                            }`}
                        onClick={() => setTheme(item.value)}
                        disabled={!mounted}
                        aria-label={item.label}
                        aria-pressed={isActive}
                        title={item.label}
                    >
                        <Icon size={17} strokeWidth={2} />
                    </button>
                );
            })}
        </div>
    );
}