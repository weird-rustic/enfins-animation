
import {
    Database,
    Cloud,
    ChartNoAxesCombined,
    Code,
} from "lucide-react";

import styles from "./trust-bar.module.scss";

const capabilities = [
    {
        title: "Oracle & ERP",
        description: "Enterprise business systems",
        icon: Database,
    },
    {
        title: "Cloud Solutions",
        description: "Modern cloud infrastructure",
        icon: Cloud,
    },
    {
        title: "Data & Analytics",
        description: "Business intelligence",
        icon: ChartNoAxesCombined,
    },
    {
        title: "Custom Software",
        description: "Purpose-built applications",
        icon: Code,
    },
];

export default function TrustBar() {
    return (
        <section
            className={styles.trustBar}
            aria-label="ENFINS technology capabilities"
        >
            <div className={styles.container}>
                <div className={styles.introduction}>
                    <span className={styles.eyebrow}>
                        OUR TECHNOLOGY FOCUS
                    </span>

                    <h2>
                        Technology built around business needs.
                    </h2>
                </div>

                <div className={styles.capabilities}>
                    {capabilities.map((capability) => {
                        const Icon = capability.icon;

                        return (
                            <div
                                className={styles.capability}
                                key={capability.title}
                            >
                                <div className={styles.iconWrapper}>
                                    <Icon size={23} strokeWidth={1.8} />
                                </div>

                                <div className={styles.content}>
                                    <h3>{capability.title}</h3>
                                    <p>{capability.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
