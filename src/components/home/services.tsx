
import Link from "next/link";

import {
    Database,
    Code,
    Cloud,
    ChartNoAxesCombined,
    Workflow,
    ShieldCheck,
    ArrowUpRight,
} from "lucide-react";

import styles from "./services.module.scss";

const services = [
    {
        id: "erp-solutions",
        title: "ERP Solutions",
        description:
            "Streamline enterprise operations with integrated business management systems, process automation and ERP implementation.",
        icon: Database,
        href: "/services/erp-solutions",
    },
    {
        id: "custom-software",
        title: "Custom Software Development",
        description:
            "Build scalable web applications and business software tailored to your organization's specific requirements.",
        icon: Code,
        href: "/services/custom-software",
    },
    {
        id: "cloud-solutions",
        title: "Cloud & Infrastructure",
        description:
            "Modernize your technology infrastructure with cloud solutions, deployment strategies and reliable system architecture.",
        icon: Cloud,
        href: "/services/cloud-solutions",
    },
    {
        id: "data-analytics",
        title: "Data & Analytics",
        description:
            "Transform business data into meaningful insights through reporting, dashboards and analytics solutions.",
        icon: ChartNoAxesCombined,
        href: "/services/data-analytics",
    },
    {
        id: "digital-transformation",
        title: "Digital Transformation",
        description:
            "Improve operational efficiency by modernizing workflows, integrating systems and digitizing business processes.",
        icon: Workflow,
        href: "/services/digital-transformation",
    },
    {
        id: "it-consulting",
        title: "IT Consulting & Support",
        description:
            "Make informed technology decisions with technical consulting, implementation guidance and ongoing IT support.",
        icon: ShieldCheck,
        href: "/services/it-consulting",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className={styles.services}
            aria-labelledby="services-heading"
        >
            <div className={styles.container}>
                <div className={styles.heading}>
                    <span className={styles.eyebrow}>
                        WHAT WE DO
                    </span>

                    <h2 id="services-heading">
                        Technology solutions that move businesses forward.
                    </h2>

                    <p>
                        We combine technology expertise and business understanding
                        to deliver solutions that solve real operational challenges.
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.id}
                                className={styles.card}
                            >
                                <div className={styles.cardTop}>
                                    <div className={styles.iconWrapper}>
                                        <Icon size={25} strokeWidth={1.8} />
                                    </div>

                                    <span className={styles.cardNumber}>
                                        {String(
                                            services.indexOf(service) + 1
                                        ).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3>{service.title}</h3>

                                <p>{service.description}</p>

                                <Link
                                    href={service.href}
                                    className={styles.serviceLink}
                                    aria-label={`Explore ${service.title}`}
                                >
                                    Explore service
                                    <ArrowUpRight size={17} />
                                </Link>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.footer}>
                    <p>
                        Looking for a solution tailored to your business?
                    </p>

                    <Link
                        href="/contact"
                        className={styles.contactLink}
                    >
                        Discuss your requirements
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
