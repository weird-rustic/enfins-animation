
import Link from "next/link";

import {
    ArrowUpRight,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import styles from "./footer.module.scss";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
];

const serviceLinks = [
    { label: "ERP & Enterprise Solutions", href: "/services/erp" },
    { label: "Custom Software Development", href: "/services/custom-software" },
    { label: "Cloud & Infrastructure", href: "/services/cloud" },
    { label: "Data & Analytics", href: "/services/data-analytics" },
    { label: "Business Automation", href: "/services/automation" },
    { label: "IT Consulting & Support", href: "/services/consulting" },
];

const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-policy" },
];

const socialLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        abbreviation: "in",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/",
        abbreviation: "f",
    },
];

export default function Footer() {
    const currentYear = 2026;

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerMain}>
                    {/* Company Information */}

                    <div className={styles.companyColumn}>
                        <Link href="/" className={styles.logo}>
                            ENFINS<span>.</span>
                        </Link>

                        <p className={styles.companyDescription}>
                            Delivering enterprise technology, intelligent software
                            solutions, and digital transformation strategies
                            designed around business needs.
                        </p>

                        <div className={styles.socialLinks}>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ENFINS on ${social.label}`}
                                    className={styles.socialLink}
                                >
                                    <span aria-hidden="true">
                                        {social.abbreviation}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}

                    <div className={styles.footerColumn}>
                        <h2 className={styles.columnHeading}>
                            Quick Links
                        </h2>

                        <ul className={styles.footerLinks}>
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}

                    <div className={styles.footerColumn}>
                        <h2 className={styles.columnHeading}>
                            Our Services
                        </h2>

                        <ul className={styles.footerLinks}>
                            {serviceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}

                    <div className={styles.footerColumn}>
                        <h2 className={styles.columnHeading}>
                            Get in Touch
                        </h2>

                        <p className={styles.contactIntro}>
                            Have a business challenge or technology project
                            in mind? Let&apos;s start a conversation.
                        </p>

                        <ul className={styles.contactList}>
                            <li>
                                <Mail size={18} />
                                <span>Email address to be confirmed</span>
                            </li>

                            <li>
                                <Phone size={18} />
                                <span>Contact number to be confirmed</span>
                            </li>

                            <li>
                                <MapPin size={18} />
                                <span>Business location to be confirmed</span>
                            </li>
                        </ul>

                        <Link
                            href="/contact"
                            className={styles.contactButton}
                        >
                            Contact Our Team
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Bottom Footer */}

                <div className={styles.footerBottom}>
                    <p className={styles.copyright}>
                        © {currentYear} ENFINS. All rights reserved.
                    </p>

                    <nav
                        className={styles.legalLinks}
                        aria-label="Legal navigation"
                    >
                        {legalLinks.map((link) => (
                            <Link key={link.href} href={link.href}>
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
