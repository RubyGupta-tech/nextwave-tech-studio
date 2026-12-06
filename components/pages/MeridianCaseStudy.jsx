import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../../src/styles/global.css";

const quickFacts = [
    { label: "Client / Type", value: "Internal Operations SaaS Prototype" },
    { label: "Role", value: "Product Design & Full-Stack Development" },
    { label: "Stack", value: "Next.js 15, React 19, TypeScript, Tailwind CSS, SQLite" },
    {
        label: "Live Demo",
        value: "meridian-company-portal.vercel.app",
        href: "https://meridian-company-portal.vercel.app/",
    },
];

const techStack = [
    { label: "Next.js 15", icon: "▲" },
    { label: "React 19", icon: "⚛️" },
    { label: "TypeScript", icon: "📘" },
    { label: "Tailwind CSS", icon: "🎨" },
    { label: "SQLite", icon: "🗄️" },
];

const challenges = [
    "Unify scattered internal workflows — onboarding, pay stubs, PTO, and 1x1 notes — into a single calm interface.",
    "Give employees and managers role-aware visibility without overwhelming dashboards or steep learning curves.",
    "Keep 1x1 coaching notes, action items, and manager feedback organized and searchable over time.",
    "Deliver company-wide announcements and payroll receipts in a fast, dependable full-stack workspace.",
];

const modules = [
    {
        title: "Employee Onboarding Hub",
        desc: "Structured checklists, key policies, and day-one resources so new hires ramp up with clarity instead of scattered docs.",
    },
    {
        title: "Payroll & Payment Receipts",
        desc: "Clean, centralized access to payment history and downloadable pay receipts without digging through emails.",
    },
    {
        title: "1x1 Coaching Logs & Manager Feedback",
        desc: "Shared meeting agendas, ongoing feedback notes, and follow-up tracking to make every 1x1 intentional and actionable.",
    },
    {
        title: "Vacation & PTO Scheduling",
        desc: "Transparent time-off balances, request submission, and manager approval flows designed for calm team planning.",
    },
    {
        title: "Company-Wide Announcements",
        desc: "A focused internal broadcast feed ensuring important leadership updates and team milestones never get buried in chat.",
    },
];

const values = [
    { metric: "5", label: "Core Modules", sub: "Unified in one portal" },
    { metric: "2", label: "Role Perspectives", sub: "Employee & Manager views" },
    { metric: "100%", label: "Full-Stack", sub: "Next.js 15 + SQLite" },
];

const MeridianCaseStudy = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
            { threshold: 0.1 }
        );
        document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="subpage cs-page">
            {/* ── Hero ── */}
            <section className="about-hero cs-hero">
                <div className="hero-waves-container">
                    <svg className="hero-wave wave-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <path
                            fill="rgba(26,188,156,0.12)"
                            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                        />
                    </svg>
                    <svg className="hero-wave wave-2" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <path
                            fill="rgba(37,99,235,0.18)"
                            d="M0,192L48,181.3C96,171,192,149,288,149.3C384,149,480,171,576,192C672,213,768,235,864,224C960,213,1056,171,1152,149.3C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                        />
                    </svg>
                    <div className="hero-glow-trails">
                        {[...Array(18)].map((_, i) => (
                            <div key={i} className="hero-star-particle" />
                        ))}
                    </div>
                </div>
                <div className="hero-glow hero-glow-1" />
                <div className="hero-glow hero-glow-2" />

                <div className="container">
                    <div className="about-hero-content reveal">
                        {/* Breadcrumb */}
                        <div className="cs-breadcrumb">
                            <Link to="/" className="cs-breadcrumb-link">Home</Link>
                            <span className="cs-breadcrumb-sep">›</span>
                            <Link to="/portfolio" className="cs-breadcrumb-link">Portfolio</Link>
                            <span className="cs-breadcrumb-sep">›</span>
                            <span>Meridian Company Portal</span>
                        </div>

                        <span className="about-badge">Web Application · Internal Portal</span>
                        <h1>
                            Meridian{" "}
                            <span className="innovation-gradient">Company Portal</span>
                        </h1>
                        <p className="lead">
                            One calm, unified workspace for payroll receipts, 1x1 coaching, vacation scheduling, and internal communications.
                        </p>

                        {/* Status & Stack Pills */}
                        <div className="cs-status-row">
                            <span className="cs-status-badge">
                                <span className="cs-status-dot" />
                                Live Interactive Demo
                            </span>
                            <span className="cs-meta-pill">Next.js 15</span>
                            <span className="cs-meta-pill">React 19</span>
                            <span className="cs-meta-pill">TypeScript</span>
                            <span className="cs-meta-pill">SQLite</span>
                        </div>

                        {/* Hero Action Buttons */}
                        <div className="cs-hero-actions">
                            <a
                                href="https://meridian-company-portal.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="primary-btn"
                            >
                                View Live Demo ↗
                            </a>
                            <a
                                href="https://github.com/Rubygupta04/meridian-company-portal"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cs-secondary-btn"
                            >
                                View Source on GitHub ↗
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Body ── */}
            <div className="page-content">
                <div className="content-container cs-content">
                    {/* ── Quick Facts Grid ── */}
                    <div className="cs-quick-facts reveal">
                        {quickFacts.map((fact, i) => (
                            <div key={i} className="cs-fact-item">
                                <span className="cs-fact-label">{fact.label}</span>
                                {fact.href ? (
                                    <a
                                        href={fact.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="cs-fact-value cs-fact-link"
                                    >
                                        {fact.value} ↗
                                    </a>
                                ) : (
                                    <span className="cs-fact-value">{fact.value}</span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ── Preview Mockup ── */}
                    <div className="cs-preview-frame reveal">
                        <div className="browser-header">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <div className="browser-address">https://meridian-company-portal.vercel.app/</div>
                        </div>
                        <img
                            src="/images/portfolio/meridian-portal.jpg"
                            alt="Meridian — Employee & Manager Company Portal dashboard preview"
                            className="cs-preview-img"
                        />
                    </div>

                    {/* ── Key Metrics ── */}
                    <div className="cs-metrics-row reveal">
                        {values.map((v, i) => (
                            <div key={i} className="cs-metric-card">
                                <span className="cs-metric-number">{v.metric}</span>
                                <span className="cs-metric-label">{v.label}</span>
                                <span className="cs-metric-sub">{v.sub}</span>
                            </div>
                        ))}
                    </div>

                    {/* ── Overview ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">Overview</div>
                        <h2 className="section-heading">About Meridian</h2>
                        <p>
                            Meridian is an internal operations SaaS prototype designed to replace fragmented spreadsheets, email threads, and disconnected HR portals. Built end-to-end with Next.js 15, React 19, TypeScript, Tailwind CSS, and SQLite, it gives employees and managers a single calm workspace for day-to-day company life.
                        </p>
                    </div>

                    {/* ── Challenge ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">The Challenge</div>
                        <h2 className="section-heading">Why Teams Needed One Calm Hub</h2>
                        <p>Growing teams often juggle five different tools for basic people operations. Meridian was built to solve four core pain points:</p>
                        <ul className="cs-challenge-list">
                            {challenges.map((c, i) => (
                                <li key={i} className="cs-challenge-item">
                                    <span className="cs-check">✓</span>
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Solution / Core Modules ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">The Solution</div>
                        <h2 className="section-heading">Key Modules Built</h2>
                        <div className="cs-solution-list">
                            {modules.map((s, i) => (
                                <div key={i} className="cs-solution-item">
                                    <span className="cs-solution-num">0{i + 1}</span>
                                    <div className="cs-solution-body">
                                        <h4>{s.title}</h4>
                                        <p>{s.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Tech Stack ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">Technologies</div>
                        <h2 className="section-heading">Stack &amp; Architecture</h2>
                        <div className="cs-tech-grid">
                            {techStack.map((t, i) => (
                                <div key={i} className="cs-tech-badge">
                                    <span className="cs-tech-icon">{t.icon}</span>
                                    {t.label}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── CTA ── */}
                    <div className="cta-section reveal">
                        <h2>Need a custom portal or internal web app?</h2>
                        <p style={{ color: "rgba(248,250,252,0.65)", marginBottom: "24px" }}>
                            Explore the live Meridian prototype or reach out to discuss building a tailored internal tool for your team.
                        </p>
                        <div className="cs-hero-actions" style={{ justifyContent: "center" }}>
                            <a
                                href="https://meridian-company-portal.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="primary-btn"
                            >
                                Launch Live Demo ↗
                            </a>
                            <Link
                                to="/?nav=contact"
                                className="cs-secondary-btn"
                                onClick={() => window.sessionStorage.setItem("scroll_to_contact", "true")}
                            >
                                Start Your Project
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MeridianCaseStudy;
