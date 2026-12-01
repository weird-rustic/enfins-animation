import Link from "next/link";
import {
    Lightbulb,
    Scaling,
    Workflow,
    ShieldCheck,
    MessagesSquare,
    RefreshCw,
    ArrowUpRight,
} from "lucide-react";

import styles from "./why-choose.module.scss";

const reasons = [
    {
        number: "01",
        title: "Business-First Thinking",
        description:
            "We focus on understanding business challenges before recommending technology. Every solution should have a clear purpose and measurable business value.",
        icon: Lightbulb,
    },
    {
        number: "02",
        title: "Scalable Architecture",
        description:
            "We emphasize flexible and scalable architecture so technology solutions can adapt as business requirements and workloads grow.",
        icon: Scaling,
    },
    {
        number: "03",
        title: "Integration Mindset",
        description:
            "We value connected systems and streamlined workflows, helping businesses reduce information silos and improve operational consistency.",
        icon: Workflow,
    },
    {
        number: "04",
        title: "Security-Conscious Delivery",
        description:
            "Security, access control, and data protection should be considered throughout the solution lifecycle, not added as an afterthought.",
        icon: ShieldCheck,
    },
    {
        number: "05",
        title: "Transparent Collaboration",
        description:
            "Clear communication, shared expectations, and an understanding of project priorities help build productive working relationships.",
        icon: MessagesSquare,
    },
    {
        number: "06",
        title: "Continuous Improvement",
        description:
            "Business needs change. We believe technology should evolve through ongoing evaluation, refinement, and thoughtful improvements.",
        icon: RefreshCw,
    },
];

export default function WhyChoose() {
    return (
        <section id="why-choose" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        THE ENFINS DIFFERENCE
                    </span>

                    <h2 className={styles.heading}>
                        Why Choose <span>ENFINS?</span>
                    </h2>

                    <p className={styles.introduction}>
                        Choosing a technology partner is about more than selecting
                        software. It is about finding the right approach to solving
                        business challenges, supporting growth, and building for
                        the future.
                    </p>
                </div>

                <div className={styles.reasonsGrid}>
                    {reasons.map((reason) => {
                        const Icon = reason.icon;

                        return (
                            <article
                                key={reason.number}
                                className={styles.reasonCard}
                            >
                                <div className={styles.cardTop}>
                                    <div className={styles.iconWrapper}>
                                        <Icon size={25} strokeWidth={1.7} />
                                    </div>

                                    <span className={styles.number}>
                                        {reason.number}
                                    </span>
                                </div>

                                <h3 className={styles.cardTitle}>
                                    {reason.title}
                                </h3>

                                <p className={styles.cardDescription}>
                                    {reason.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottomBanner}>
                    <div className={styles.bannerContent}>
                        <h3>
                            Let&apos;s build something meaningful.
                        </h3>

                        <p>
                            Discuss your business challenges and explore how the
                            right technology approach can help.
                        </p>
                    </div>

                    <Link href="/contact" className={styles.bannerButton}>
                        Talk to Our Team
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}