
import Link from "next/link";

import {
    Landmark,
    HeartPulse,
    Factory,
    ShoppingCart,
    GraduationCap,
    BriefcaseBusiness,
    ArrowUpRight,
} from "lucide-react";

import styles from "./industries.module.scss";

const industries = [
    {
        id: "banking-finance",
        number: "01",
        title: "Banking & Finance",
        description:
            "Support financial operations with integrated enterprise systems, financial reporting, data management and process automation.",
        capabilities: [
            "Financial management systems",
            "Reporting and analytics",
            "Business process automation",
        ],
        icon: Landmark,
        href: "/industries/banking-finance",
    },
    {
        id: "healthcare",
        number: "02",
        title: "Healthcare",
        description:
            "Improve administrative efficiency and information management through connected digital systems and streamlined workflows.",
        capabilities: [
            "Healthcare information systems",
            "Operational reporting",
            "Workflow management",
        ],
        icon: HeartPulse,
        href: "/industries/healthcare",
    },
    {
        id: "manufacturing",
        number: "03",
        title: "Manufacturing",
        description:
            "Connect production, inventory, procurement and supply chain operations through integrated business technology.",
        capabilities: [
            "Production planning",
            "Inventory management",
            "Supply chain integration",
        ],
        icon: Factory,
        href: "/industries/manufacturing",
    },
    {
        id: "retail-ecommerce",
        number: "04",
        title: "Retail & E-commerce",
        description:
            "Create connected commerce experiences with systems that support sales, inventory, customer engagement and operations.",
        capabilities: [
            "E-commerce platforms",
            "Sales and inventory systems",
            "Customer management",
        ],
        icon: ShoppingCart,
        href: "/industries/retail-ecommerce",
    },
    {
        id: "education",
        number: "05",
        title: "Education",
        description:
            "Modernize educational administration and digital learning experiences with integrated information systems.",
        capabilities: [
            "Student management systems",
            "Learning platforms",
            "Administrative automation",
        ],
        icon: GraduationCap,
        href: "/industries/education",
    },
    {
        id: "professional-services",
        number: "06",
        title: "Professional Services",
        description:
            "Help service organizations manage clients, projects, resources and business operations more effectively.",
        capabilities: [
            "Project management systems",
            "Client portals",
            "Resource and workflow management",
        ],
        icon: BriefcaseBusiness,
        href: "/industries/professional-services",
    },
];

export default function Industries() {
    return (
        <section
            id="industries"
            className={styles.industries}
            aria-labelledby="industries-heading"
        >
            <div className={styles.container}>
                <div className={styles.heading}>
                    <span className={styles.eyebrow}>
                        INDUSTRIES WE SERVE
                    </span>

                    <h2 id="industries-heading">
                        Technology for every business landscape.
                    </h2>

                    <p>
                        Every industry has different challenges. We focus on
                        understanding those challenges and applying technology
                        that supports real business operations.
                    </p>
                </div>

                <div className={styles.grid}>
                    {industries.map((industry) => {
                        const Icon = industry.icon;

                        return (
                            <article
                                key={industry.id}
                                className={styles.card}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrapper}>
                                        <Icon size={26} strokeWidth={1.8} />
                                    </div>

                                    <span className={styles.number}>
                                        {industry.number}
                                    </span>
                                </div>

                                <h3>{industry.title}</h3>

                                <p className={styles.description}>
                                    {industry.description}
                                </p>

                                <ul className={styles.capabilities}>
                                    {industry.capabilities.map((capability) => (
                                        <li key={capability}>
                                            {capability}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={industry.href}
                                    className={styles.industryLink}
                                    aria-label={`Explore ${industry.title} solutions`}
                                >
                                    Explore industry
                                    <ArrowUpRight size={17} />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottomNote}>
                    <div>
                        <h3>Different industries. One technology partner.</h3>
                        <p>
                            Let&apos;s discuss the technology challenges specific to
                            your business.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className={styles.contactLink}
                    >
                        Talk to our team
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
