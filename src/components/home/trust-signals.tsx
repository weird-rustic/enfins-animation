
import Link from "next/link";

import {
    ShieldCheck,
    Target,
    Handshake,
    TrendingUp,
    ArrowUpRight,
    MessageSquareQuote,
} from "lucide-react";

import styles from "./trust-signals.module.scss";

const trustSignals = [
    {
        number: "01",
        title: "Business-Focused Approach",
        description:
            "We begin by understanding business objectives and operational challenges before recommending technology.",
        icon: Target,
    },
    {
        number: "02",
        title: "Security-Conscious Delivery",
        description:
            "We consider access control, data protection, and security requirements throughout solution design and development.",
        icon: ShieldCheck,
    },
    {
        number: "03",
        title: "Transparent Collaboration",
        description:
            "Clear communication, realistic expectations, and shared priorities help establish productive working relationships.",
        icon: Handshake,
    },
    {
        number: "04",
        title: "Long-Term Perspective",
        description:
            "We consider maintainability, scalability, and continuous improvement when approaching technology solutions.",
        icon: TrendingUp,
    },
];

export default function TrustSignals() {
    return (
        <section
            id="trust"
            className={styles.section}
        >
            <div className={styles.container}>

                {/* Section heading */}
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        BUILT ON TRUST
                    </span>

                    <h2 className={styles.heading}>
                        A Technology Partner
                        <span> You Can Work With</span>
                    </h2>

                    <p className={styles.introduction}>
                        Strong business relationships start with
                        understanding, transparency, and a commitment
                        to delivering practical technology solutions.
                    </p>
                </div>

                {/* Trust signals */}
                <div className={styles.trustGrid}>
                    {trustSignals.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.number}
                                className={styles.trustCard}
                            >
                                <div className={styles.cardTop}>
                                    <div className={styles.iconWrapper}>
                                        <Icon
                                            size={25}
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    <span className={styles.number}>
                                        {item.number}
                                    </span>
                                </div>

                                <h3 className={styles.cardTitle}>
                                    {item.title}
                                </h3>

                                <p className={styles.cardDescription}>
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

                {/* Client feedback introduction */}
                <div className={styles.feedbackPanel}>
                    <div className={styles.feedbackIcon}>
                        <MessageSquareQuote size={30} />
                    </div>

                    <div className={styles.feedbackContent}>
                        <span className={styles.feedbackEyebrow}>
                            CLIENT RELATIONSHIPS
                        </span>

                        <h3>
                            Every successful partnership
                            begins with a conversation.
                        </h3>

                        <p>
                            We believe trust is built through clear
                            communication, an understanding of business
                            needs, and consistent delivery. Let&apos;s discuss
                            what your organization needs.
                        </p>

                        <Link
                            href="/contact"
                            className={styles.feedbackLink}
                        >
                            Start a Conversation
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}
