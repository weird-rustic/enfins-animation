
import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    Building2,
    CheckCircle2,
    Factory,
    GraduationCap,
    HeartPulse,
    Landmark,
    Layers3,
    Network,
    BriefcaseBusiness,
    ShieldCheck,
    ShoppingCart,
    Workflow,
    Cloud,
    Database,
    Code2,
} from "lucide-react";

import styles from "./industries.module.scss";

export const metadata: Metadata = {
    title: "Industries",
    description:
        "Explore how ENFINS approaches industry-specific technology challenges through enterprise software, ERP solutions, automation, data management and digital transformation.",
};

const industries = [
    {
        number: "01",
        title: "Banking & Finance",
        description:
            "Support complex financial operations with integrated systems designed to improve reporting, data management, operational visibility and process efficiency.",
        capabilities: [
            "Financial management systems",
            "Reporting and analytics",
            "Workflow automation",
            "Data integration",
        ],
        icon: Landmark,
        accent: "finance",
    },
    {
        number: "02",
        title: "Healthcare",
        description:
            "Improve administrative operations and information management through connected digital systems and structured business workflows.",
        capabilities: [
            "Healthcare information systems",
            "Administrative automation",
            "Operational reporting",
            "Information management",
        ],
        icon: HeartPulse,
        accent: "healthcare",
    },
    {
        number: "03",
        title: "Manufacturing",
        description:
            "Connect production, inventory, procurement and supply chain processes through integrated enterprise technology.",
        capabilities: [
            "Production planning systems",
            "Inventory management",
            "Procurement workflows",
            "Supply chain integration",
        ],
        icon: Factory,
        accent: "manufacturing",
    },
    {
        number: "04",
        title: "Retail & E-commerce",
        description:
            "Build connected commerce operations with technology supporting sales, inventory, customer engagement and business administration.",
        capabilities: [
            "E-commerce platforms",
            "Sales and inventory systems",
            "Customer management",
            "Business reporting",
        ],
        icon: ShoppingCart,
        accent: "retail",
    },
    {
        number: "05",
        title: "Education",
        description:
            "Modernize educational administration and digital learning experiences with integrated information systems and streamlined processes.",
        capabilities: [
            "Student management systems",
            "Learning platforms",
            "Administrative workflows",
            "Reporting and analytics",
        ],
        icon: GraduationCap,
        accent: "education",
    },
    {
        number: "06",
        title: "Professional Services",
        description:
            "Help service organizations coordinate clients, projects, resources and internal operations through connected business applications.",
        capabilities: [
            "Project management systems",
            "Client portals",
            "Resource management",
            "Workflow automation",
        ],
        icon: BriefcaseBusiness,
        accent: "professional",
    },
    {
        number: "07",
        title: "Insurance",
        description:
            "Support insurance business processes with structured information systems, operational workflows and data-driven reporting.",
        capabilities: [
            "Policy administration workflows",
            "Claims process management",
            "Customer information systems",
            "Operational reporting",
        ],
        icon: ShieldCheck,
        accent: "insurance",
    },
    {
        number: "08",
        title: "Asset & Investment Management",
        description:
            "Organize investment operations and business information through integrated data management, reporting and workflow solutions.",
        capabilities: [
            "Investment data management",
            "Portfolio reporting",
            "Financial information systems",
            "Process automation",
        ],
        icon: BarChart3,
        accent: "investment",
    },
];

const capabilities = [
    {
        title: "Enterprise Resource Planning",
        description:
            "Connect core business functions through integrated enterprise applications and structured operational processes.",
        icon: Layers3,
    },
    {
        title: "Business Process Automation",
        description:
            "Reduce repetitive manual work by designing consistent, controlled and traceable business workflows.",
        icon: Workflow,
    },
    {
        title: "Data Management & Reporting",
        description:
            "Organize business information and make operational data more accessible through reporting and analytics.",
        icon: Database,
    },
    {
        title: "Application Development",
        description:
            "Develop web applications and business portals around specific organizational requirements.",
        icon: Code2,
    },
    {
        title: "System Integration",
        description:
            "Connect applications and information flows to reduce isolated systems and disconnected processes.",
        icon: Network,
    },
    {
        title: "Cloud & Digital Transformation",
        description:
            "Modernize application environments and support the transition toward more connected digital operations.",
        icon: Cloud,
    },
];

const deliverySteps = [
    {
        number: "01",
        title: "Understand the business",
        description:
            "We begin by understanding the organization's objectives, existing processes, users and operational challenges.",
    },
    {
        number: "02",
        title: "Define the solution",
        description:
            "We translate business requirements into a practical solution scope, technical direction and implementation plan.",
    },
    {
        number: "03",
        title: "Build and integrate",
        description:
            "We develop, configure and integrate the required applications, workflows and supporting systems.",
    },
    {
        number: "04",
        title: "Test and improve",
        description:
            "We validate functionality, review expected outcomes and address issues before deployment.",
    },
    {
        number: "05",
        title: "Deploy and support",
        description:
            "We support deployment and help organizations maintain and improve their technology solutions.",
    },
];

export default function IndustriesPage() {
    return (
        <main className={styles.page}>
            {/* Hero */}
            <section
                className={styles.hero}
                aria-labelledby="industries-title"
            >
                <div className={styles.heroGlow} />

                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <div className={styles.breadcrumb}>
                            <Link href="/">Home</Link>
                            <span>/</span>
                            <span>Industries</span>
                        </div>

                        <span className={styles.eyebrow}>
                            INDUSTRIES WE SERVE
                        </span>

                        <h1 id="industries-title">
                            Technology built around{" "}
                            <span>your industry.</span>
                        </h1>

                        <p className={styles.heroDescription}>
                            Every industry operates differently. We focus on
                            understanding those differences and developing
                            technology solutions that support the way
                            organizations work.
                        </p>

                        <div className={styles.heroActions}>
                            <Link
                                href="/contact"
                                className={styles.primaryButton}
                            >
                                Discuss your requirements
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/services"
                                className={styles.secondaryButton}
                            >
                                Explore our services
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>
                    </div>

                    <div
                        className={styles.heroVisual}
                        aria-hidden="true"
                    >
                        <div className={styles.visualOrb}>

                            <div className={`${styles.orbit} ${styles.orbitOne}`} />
                            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
                            <div className={`${styles.orbit} ${styles.orbitThree}`} />

                            <div className={styles.visualCore}>
                                <Building2 size={42} strokeWidth={1.4} />
                                <span>BUSINESS</span>
                                <strong>TECHNOLOGY</strong>
                            </div>

                            <div className={`${styles.floatingIcon} ${styles.floatingOne}`}>
                                <Landmark size={22} />
                            </div>

                            <div className={`${styles.floatingIcon} ${styles.floatingTwo}`}>
                                <Factory size={22} />
                            </div>

                            <div className={`${styles.floatingIcon} ${styles.floatingThree}`}>
                                <HeartPulse size={22} />
                            </div>

                            <div className={`${styles.floatingIcon} ${styles.floatingFour}`}>
                                <ShoppingCart size={22} />
                            </div>
                        </div>

                        <div className={styles.visualCaption}>
                            <span className={styles.captionDot} />
                            <span>Business needs first. Technology follows.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className={styles.introduction}>
                <div className={styles.container}>
                    <div className={styles.introGrid}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                INDUSTRY UNDERSTANDING
                            </span>

                            <h2>
                                Different business environments require
                                different technology approaches.
                            </h2>
                        </div>

                        <div className={styles.introText}>
                            <p>
                                A financial organization, a manufacturing
                                operation and an educational institution do not
                                share identical processes or priorities.
                            </p>

                            <p>
                                Technology should reflect those differences.
                                Our approach starts with business requirements,
                                operational workflows and information needs
                                before moving into solution design and
                                implementation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Industry Grid */}
            <section
                className={styles.industrySection}
                aria-labelledby="industry-grid-title"
            >
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.sectionEyebrow}>
                            INDUSTRY LANDSCAPE
                        </span>

                        <h2 id="industry-grid-title">
                            Solutions for different business environments.
                        </h2>

                        <p>
                            Explore the operational areas where enterprise
                            applications, integrated systems and digital
                            workflows can support organizations.
                        </p>
                    </div>

                    <div className={styles.industryGrid}>
                        {industries.map((industry) => {
                            const Icon = industry.icon;

                            return (
                                <article
                                    key={industry.number}
                                    className={styles.industryCard}
                                >
                                    <div className={styles.cardTop}>
                                        <div className={styles.industryIcon}>
                                            <Icon
                                                size={25}
                                                strokeWidth={1.7}
                                            />
                                        </div>

                                        <span className={styles.cardNumber}>
                                            {industry.number}
                                        </span>
                                    </div>

                                    <h3>{industry.title}</h3>

                                    <p className={styles.cardDescription}>
                                        {industry.description}
                                    </p>

                                    <div className={styles.capabilityList}>
                                        <span className={styles.listLabel}>
                                            Relevant solution areas
                                        </span>

                                        <ul>
                                            {industry.capabilities.map(
                                                (capability) => (
                                                    <li key={capability}>
                                                        <CheckCircle2
                                                            size={15}
                                                        />
                                                        <span>{capability}</span>
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>

                                    <div className={styles.cardFooter}>
                                        <span>Industry overview</span>
                                        <ArrowUpRight size={17} />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Cross-industry capabilities */}
            <section
                className={styles.capabilitiesSection}
                aria-labelledby="capabilities-title"
            >
                <div className={styles.container}>
                    <div className={styles.capabilitiesHeading}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                CROSS-INDUSTRY CAPABILITIES
                            </span>

                            <h2 id="capabilities-title">
                                Core technology capabilities. Applied to
                                different business needs.
                            </h2>
                        </div>

                        <p>
                            Many organizations face similar technology
                            challenges, even when their industries are
                            different. These capabilities can be adapted to
                            different operating environments.
                        </p>
                    </div>

                    <div className={styles.capabilitiesGrid}>
                        {capabilities.map((capability, index) => {
                            const Icon = capability.icon;

                            return (
                                <article
                                    key={capability.title}
                                    className={styles.capabilityCard}
                                >
                                    <div className={styles.capabilityIcon}>
                                        <Icon size={24} strokeWidth={1.7} />
                                    </div>

                                    <span className={styles.capabilityNumber}>
                                        CAPABILITY 0{index + 1}
                                    </span>

                                    <h3>{capability.title}</h3>

                                    <p>{capability.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Delivery approach */}
            <section
                className={styles.deliverySection}
                aria-labelledby="delivery-title"
            >
                <div className={styles.container}>
                    <div className={styles.deliveryGrid}>
                        <div className={styles.deliveryIntro}>
                            <span className={styles.sectionEyebrow}>
                                OUR DELIVERY APPROACH
                            </span>

                            <h2 id="delivery-title">
                                From business understanding to practical
                                implementation.
                            </h2>

                            <p>
                                A structured delivery approach helps keep
                                business objectives, technical decisions and
                                implementation activities aligned.
                            </p>

                            <Link
                                href="/services"
                                className={styles.textLink}
                            >
                                Discover our services
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className={styles.steps}>
                            {deliverySteps.map((step) => (
                                <article
                                    key={step.number}
                                    className={styles.step}
                                >
                                    <div className={styles.stepNumber}>
                                        {step.number}
                                    </div>

                                    <div className={styles.stepContent}>
                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <div className={styles.ctaCard}>
                        <div className={styles.ctaDecoration}>
                            <div />
                            <div />
                            <div />
                        </div>

                        <div className={styles.ctaContent}>
                            <span className={styles.ctaEyebrow}>
                                LET&apos;S DISCUSS YOUR BUSINESS
                            </span>

                            <h2>
                                Your industry has its own challenges.
                                Your technology should address them.
                            </h2>

                            <p>
                                Tell us about your organization, its processes
                                and the technology challenges you want to
                                address. We can discuss a suitable direction.
                            </p>

                            <Link
                                href="/contact"
                                className={styles.ctaButton}
                            >
                                Start a conversation
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
