import Link from "next/link";
import {
    ArrowUpRight,
    MessageSquareQuote,
    ShieldCheck,
    Users,
} from "lucide-react";

import styles from "./testimonials.module.scss";

const testimonials = [
    {
        id: 1,
        quote:
            "Customer feedback will be displayed here once ENFINS has received and approved an authentic client testimonial.",
        name: "Client Name",
        designation: "Client Designation",
        company: "Client Organization",
        initials: "CN",
    },
    {
        id: 2,
        quote:
            "This space is reserved for a genuine customer experience describing the value delivered by an ENFINS solution.",
        name: "Client Name",
        designation: "Client Designation",
        company: "Client Organization",
        initials: "CN",
    },
    {
        id: 3,
        quote:
            "Approved customer feedback will help visitors understand the quality of our collaboration and business solutions.",
        name: "Client Name",
        designation: "Client Designation",
        company: "Client Organization",
        initials: "CN",
    },
];

const trustFeatures = [
    {
        icon: ShieldCheck,
        title: "Trust Through Transparency",
        description:
            "We believe strong business relationships begin with honest communication.",
    },
    {
        icon: Users,
        title: "Collaboration That Matters",
        description:
            "We work closely with stakeholders to understand their business needs.",
    },
    {
        icon: MessageSquareQuote,
        title: "Customer Experiences",
        description:
            "We value authentic feedback and continuously learn from our customers.",
    },
];

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className={styles.testimonials}
            aria-labelledby="testimonials-heading"
        >
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        CUSTOMER EXPERIENCES
                    </span>

                    <h2 id="testimonials-heading" className={styles.heading}>
                        What Our Clients
                        <span> Say About Us.</span>
                    </h2>

                    <p className={styles.description}>
                        Strong partnerships are built on trust, collaboration,
                        and meaningful results. We believe every customer
                        experience deserves to be heard.
                    </p>
                </div>

                <div className={styles.testimonialsGrid}>
                    {testimonials.map((testimonial) => (
                        <article
                            key={testimonial.id}
                            className={styles.testimonialCard}
                        >
                            <div className={styles.cardTop}>
                                <MessageSquareQuote
                                    size={30}
                                    className={styles.quoteIcon}
                                />

                                <span className={styles.placeholderBadge}>
                                    Sample Placeholder
                                </span>
                            </div>

                            <blockquote className={styles.quote}>
                                &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>

                            <div className={styles.clientInfo}>
                                <div className={styles.avatar}>
                                    {testimonial.initials}
                                </div>

                                <div>
                                    <h3>{testimonial.name}</h3>
                                    <p>{testimonial.designation}</p>
                                    <span>{testimonial.company}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className={styles.trustGrid}>
                    {trustFeatures.map((feature) => {
                        const FeatureIcon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={styles.trustItem}
                            >
                                <div className={styles.trustIcon}>
                                    <FeatureIcon size={23} />
                                </div>

                                <div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className={styles.bottomBanner}>
                    <div>
                        <h3>Let&apos;s Build Something Meaningful Together.</h3>
                        <p>
                            Have a business challenge or technology initiative
                            in mind? Let&apos;s discuss how we can help.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className={styles.bannerButton}
                    >
                        Start a Conversation
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}