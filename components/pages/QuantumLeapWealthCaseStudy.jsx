import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../../src/styles/global.css";

const techStack = [
    { label: "Salesforce Starter", icon: "☁️" },
    { label: "CRM Strategy", icon: "�-�️" },
    { label: "Business Process Planning", icon: "⚙️" },
    { label: "Website Development", icon: "💻" },
    { label: "Project Coordination", icon: "📋" },
];

const challenges = [
    "Centralize client and prospect information.",
    "Replace manual processes with a scalable CRM.",
    "Improve follow-up and relationship management.",
    "Build a foundation for future automation and reporting.",
];

const solutions = [
    { title: "Salesforce Starter CRM", desc: "Full implementation of Salesforce Starter, chosen for its simplicity and scalability for a growing financial services firm." },
    { title: "CRM Planning & Account Setup", desc: "Structured account configuration, object customization, and data migration planning to ensure a clean foundation." },
    { title: "Business Process Mapping", desc: "Documented existing workflows and mapped them to Salesforce functionality to reduce friction and boost adoption." },
    { title: "Website Improvements", desc: "Coordinated website updates to align the firm's digital presence with the CRM rollout and brand refresh." },
    { title: "Future Automation Prep", desc: "Laid the groundwork for automated follow-ups, email sequences, and customer engagement workflows." },
];

const values = [
    { metric: "1", label: "CRM Implementation", sub: "Salesforce Starter" },
    { metric: "5+", label: "Stakeholders Aligned", sub: "Cross-functional coordination" },
    { metric: "100%", label: "Manual Processes", sub: "Being replaced by automation" },
];

const QuantumLeapWealthCaseStudy = () => {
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
                        <path fill="rgba(26,188,156,0.12)" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
                    </svg>
                    <svg className="hero-wave wave-2" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <path fill="rgba(37,99,235,0.18)" d="M0,192L48,181.3C96,171,192,149,288,149.3C384,149,480,171,576,192C672,213,768,235,864,224C960,213,1056,171,1152,149.3C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
                    </svg>
                    <div className="hero-glow-trails">
                        {[...Array(18)].map((_, i) => <div key={i} className="hero-star-particle" />)}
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
                            <Link to="/#success-stories" className="cs-breadcrumb-link">Success Stories</Link>
                            <span className="cs-breadcrumb-sep">›</span>
                            <span>Quantum Leap Wealth</span>
                        </div>

                        <span className="about-badge">Case Study</span>
                        <h1>
                            Quantum Leap Wealth{" "}
                            <span className="innovation-gradient">CRM Modernization</span>
                        </h1>
                        <p className="lead">
                            Helping a financial services firm replace manual processes with Salesforce - and build a scalable foundation for growth.
                        </p>

                        {/* Status pill */}
                        <div className="cs-status-row">
                            <span className="cs-status-badge">
                                <span className="cs-status-dot" />
                                Implementation In Progress
                            </span>
                            <span className="cs-meta-pill">Salesforce CRM</span>
                            <span className="cs-meta-pill">Website Updates</span>
                            <span className="cs-meta-pill">Business Automation</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Body ── */}
            <div className="page-content">
                <div className="content-container cs-content">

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
                        <h2 className="section-heading">About the Client</h2>
                        <p>
                            Quantum Leap Wealth is a financial services firm focused on helping clients build long-term financial security. As the business continued to grow, it needed a modern CRM to organize client information, streamline operations, and support future growth.
                        </p>
                    </div>

                    {/* ── Challenge ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">The Challenge</div>
                        <h2 className="section-heading">What Needed to Change</h2>
                        <p>The team needed a structured path to modernize their operations. Their key objectives were:</p>
                        <ul className="cs-challenge-list">
                            {challenges.map((c, i) => (
                                <li key={i} className="cs-challenge-item">
                                    <span className="cs-check">✓</span>
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── My Role ── */}
                    <div className="content-block cs-role-block reveal">
                        <div className="cs-section-tag">My Role</div>
                        <h2 className="section-heading">Salesforce Project Coordinator</h2>
                        <p>I worked closely with the client and the Salesforce team throughout the implementation process. My responsibilities spanned the full project lifecycle:</p>
                        <div className="cs-role-grid">
                            {[
                                { icon: "🤝", title: "Stakeholder Meetings", desc: "Coordinated meetings between the client and Salesforce specialists to keep everyone aligned." },
                                { icon: "📝", title: "Requirements Gathering", desc: "Gathered business requirements and documented workflows for the implementation team." },
                                { icon: "🚀", title: "Onboarding Support", desc: "Assisted with Salesforce Starter setup and onboarding for the client's team." },
                                { icon: "📡", title: "Communication Hub", desc: "Managed communication between stakeholders to prevent bottlenecks and delays." },
                                { icon: "📅", title: "Timeline Coordination", desc: "Coordinated project timelines and implementation activities across all parties." },
                                { icon: "🌐", title: "Website Alignment", desc: "Supported website updates aligned with the CRM rollout and brand messaging." },
                            ].map((r, i) => (
                                <div key={i} className="cs-role-card">
                                    <span className="cs-role-icon">{r.icon}</span>
                                    <h4 className="cs-role-title">{r.title}</h4>
                                    <p className="cs-role-desc">{r.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Solution ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">The Solution</div>
                        <h2 className="section-heading">What We Built & Delivered</h2>
                        <div className="cs-solution-list">
                            {solutions.map((s, i) => (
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
                        <h2 className="section-heading">Stack & Approach</h2>
                        <div className="cs-tech-grid">
                            {techStack.map((t, i) => (
                                <div key={i} className="cs-tech-badge">
                                    <span className="cs-tech-icon">{t.icon}</span>
                                    {t.label}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Current Status ── */}
                    <div className="content-block cs-status-block reveal">
                        <div className="cs-status-banner">
                            <div className="cs-status-pulse">
                                <span className="cs-pulse-ring" />
                                <span className="cs-pulse-core" />
                            </div>
                            <div className="cs-status-text">
                                <h3>Implementation In Progress</h3>
                                <p>The CRM deployment is currently underway, with planning, onboarding, and configuration being completed in collaboration with the Salesforce team.</p>
                            </div>
                        </div>
                    </div>

                    {/* ── Key Value ── */}
                    <div className="content-block reveal">
                        <div className="cs-section-tag">Key Value</div>
                        <h2 className="section-heading">Business Impact</h2>
                        <div className="services-grid-primary" style={{ marginTop: "28px" }}>
                            {[
                                { h: "Better Collaboration", p: "Improved collaboration between all stakeholders - client, specialist, and coordinator." },
                                { h: "Structured CRM Process", p: "A disciplined, phased implementation process that reduces risk and accelerates adoption." },
                                { h: "Stronger Relationships", p: "Better foundation for customer relationship management and long-term client retention." },
                                { h: "Scalable Growth", p: "A scalable CRM solution designed to grow alongside the business for years to come." },
                            ].map((item, i) => (
                                <div key={i} className="service-block">
                                    <h3>{item.h}</h3>
                                    <p>{item.p}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── CTA ── */}
                    <div className="cta-section reveal">
                        <h2>Want similar results for your business?</h2>
                        <p style={{ color: "rgba(248,250,252,0.65)", marginBottom: "24px" }}>
                            Let's talk about how NextWave Tech Studio can help you modernize and grow.
                        </p>
                        <Link
                            to="/?nav=contact"
                            className="primary-btn"
                            onClick={() => window.sessionStorage.setItem("scroll_to_contact", "true")}
                        >
                            Start Your Project
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default QuantumLeapWealthCaseStudy;
