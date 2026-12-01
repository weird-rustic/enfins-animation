import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    Code2,
    Database,
    Globe2,
    ShieldCheck,
} from "lucide-react";

import styles from "./hero.module.scss";

const capabilities = [
    {
        icon: Database,
        label: "Enterprise ERP",
    },
    {
        icon: Code2,
        label: "Custom Software",
    },
    {
        icon: Globe2,
        label: "Digital Transformation",
    },
];

export default function Hero() {
    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.eyebrow}>
                        <span className={styles.eyebrowDot} />
                        ENTERPRISE TECHNOLOGY PARTNER
                    </div>

                    <h1 id="hero-title" className={styles.title}>
                        Transforming
                        <span className={styles.titleHighlight}>
                            {" "}business through technology.
                        </span>
                    </h1>

                    <p className={styles.description}>
                        We help businesses simplify complex operations, modernize
                        enterprise systems, and unlock new opportunities through
                        intelligent software solutions.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/contact" className={styles.primaryButton}>
                            Let&apos;s discuss your project
                            <ArrowRight size={18} />
                        </Link>

                        <Link href="#services" className={styles.secondaryButton}>
                            Explore our services
                        </Link>
                    </div>

                    <div className={styles.capabilities}>
                        {capabilities.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.label} className={styles.capability}>
                                    <Icon size={17} />
                                    <span>{item.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className={styles.visual}>
                    <div className={styles.visualGlow} />

                    <div className={styles.dashboard}>
                        <div className={styles.dashboardHeader}>
                            <div>
                                <span className={styles.dashboardLabel}>
                                    ENFINS BUSINESS PLATFORM
                                </span>
                                <h2>Business Overview</h2>
                            </div>

                            <span className={styles.status}>
                                <span />
                                System online
                            </span>
                        </div>

                        <div className={styles.dashboardBody}>
                            <div className={styles.welcomeCard}>
                                <div>
                                    <span>YOUR BUSINESS, CONNECTED</span>
                                    <h3>One platform. Better decisions.</h3>
                                    <p>
                                        Bring your operations, data, and teams together.
                                    </p>
                                </div>

                                <div className={styles.welcomeIcon}>
                                    <Database size={25} />
                                </div>
                            </div>

                            <div className={styles.metrics}>
                                <div className={styles.metricCard}>
                                    <span>Operations</span>
                                    <strong>Unified</strong>
                                    <small>
                                        <CheckCircle2 size={13} />
                                        Connected systems
                                    </small>
                                </div>

                                <div className={styles.metricCard}>
                                    <span>Technology</span>
                                    <strong>Modern</strong>
                                    <small>
                                        <CheckCircle2 size={13} />
                                        Scalable solutions
                                    </small>
                                </div>
                            </div>

                            <div className={styles.platformCard}>
                                <div className={styles.platformIcon}>
                                    <ShieldCheck size={20} />
                                </div>

                                <div>
                                    <strong>Built for business confidence</strong>
                                    <p>Security, reliability, and room to grow.</p>
                                </div>

                                <ArrowRight size={18} className={styles.platformArrow} />
                            </div>
                        </div>

                        <div className={styles.dashboardFooter}>
                            <span>ENFINS</span>
                            <span>Enterprise technology solutions</span>
                        </div>
                    </div>

                    <div className={styles.floatingCard}>
                        <span className={styles.floatingIcon}>
                            <CheckCircle2 size={18} />
                        </span>
                        <span>
                            <strong>Smarter workflows</strong>
                            <small>Designed around your business</small>
                        </span>
                    </div>
                </div>
            </div>

            <div className={styles.bottomNote}>
                Technology that works as hard as your business does.
            </div>
        </section>
    );
}