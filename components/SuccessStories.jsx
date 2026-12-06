import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../src/styles/global.css";

const stories = [
    {
        client: "Quantum Leap Wealth",
        category: "Salesforce CRM · Website Updates · Business Automation",
        headline: "Helping a Financial Services Firm Modernize with Salesforce CRM",
        summary:
            "Coordinated a full Salesforce Starter CRM implementation for a growing financial services firm - centralizing client data, replacing manual processes, and laying the groundwork for future automation.",
        tags: ["Salesforce Starter", "CRM Strategy", "Website Development", "Project Coordination"],
        status: "In Progress",
        statusColor: "#B8860B",
        link: "/case-studies/quantum-leap-wealth",
        accentColor: "#B8860B",
        icon: "💼",
        logo: "/logos/qlw-logo.png",
        number: "01",
    },
    {
        client: "Meridian Company Portal",
        category: "Web Application · Internal Portal · Full-Stack SaaS Prototype",
        headline: "One Calm, Unified Workspace for Payroll Receipts, 1x1 Coaching & Team Operations",
        summary:
            "A full-stack internal company portal unifying employee onboarding, payment receipts, 1x1 logs & manager feedback, vacation scheduling, and company-wide announcements in one clean workspace.",
        tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "SQLite"],
        status: "Live Demo",
        statusColor: "#0D9488",
        link: "/case-studies/meridian-company-portal",
        accentColor: "#0D9488",
        icon: "🧭",
        logo: "/images/portfolio/meridian-portal.jpg",
        number: "02",
    },
    /*
    {
        client: "Open Space STL",
        category: "Non-Profit · Salesforce CRM · Sales Team Coordination · CRM Setup",
        headline: "Streamlining Sales Operations for a St. Louis Non-Profit Creative Space",
        summary:
            "Supported Open Space STL, a non-profit creative space in St. Louis, in setting up Salesforce CRM from the ground up - organizing their sales pipeline, coordinating the sales team workflow, and building a foundation for scalable community-driven client management.",
        tags: ["Non-Profit", "Salesforce CRM", "Sales Coordination", "Pipeline Setup", "Team Onboarding"],
        status: "Completed",
        statusColor: "#4CAF50",
        link: "#",
        accentColor: "#4CAF50",
        icon: "🏢",
        logo: "/logos/openspace-logo.jpg",
        number: "02",
    },
    {
        client: "Drone Girlz",
        category: "Non-Profit · Salesforce CRM · Sales Team Coordinator · CRM Setup",
        headline: "Empowering a Non-Profit Drone Media Brand with Salesforce CRM",
        summary:
            "Worked with Drone Girlz, a non-profit drone media organization, to configure and launch Salesforce CRM - acting as sales team coordinator to align their outreach process, set up custom workflows, and ensure the team was fully onboarded and operational.",
        tags: ["Non-Profit", "Salesforce CRM", "Sales Coordination", "CRM Configuration", "Workflow Automation"],
        status: "Completed",
        statusColor: "#E91E8C",
        link: "#",
        accentColor: "#E91E8C",
        icon: "🚁",
        logo: "/logos/dronegirlz-logo.jpg",
        number: "03",
    },
    */
];

const SuccessStories = () => {
    const itemRefs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("ss-tl-visible");
                    } else {
                        // fade out when scrolled away
                        entry.target.classList.remove("ss-tl-visible");
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
        );

        itemRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="success-stories-section" id="success-stories">

            {/* ── Top Wave Divider — matches section above (dark #0F172A) ── */}
            <div className="ss-wave-top">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1440,20 1440,20 L1440,0 L0,0 Z"
                        fill="#0F172A"
                    />
                </svg>
            </div>

            {/* ── Flowing Wave Ribbon Background ── */}
            <div className="ss-ribbon-bg" aria-hidden="true">
                <svg
                    viewBox="0 0 1440 560"
                    preserveAspectRatio="xMidYMid slice"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ss-ribbon-svg"
                >
                    {/* Ribbon 1 - widest, most opaque */}
                    <path
                        d="M-100,320 C200,180 400,420 700,300 C900,210 1100,380 1600,260"
                        fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="80"
                        strokeLinecap="round"
                    />
                    {/* Ribbon 2 - medium */}
                    <path
                        d="M-100,360 C200,220 400,460 700,340 C900,250 1100,420 1600,300"
                        fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="50"
                        strokeLinecap="round"
                    />
                    {/* Ribbon 3 - thin accent */}
                    <path
                        d="M-100,290 C200,150 420,400 720,270 C920,180 1120,360 1600,230"
                        fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="28"
                        strokeLinecap="round"
                    />
                    {/* Ribbon 4 - thin top highlight */}
                    <path
                        d="M-100,250 C250,100 450,360 750,220 C950,130 1150,310 1600,180"
                        fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="16"
                        strokeLinecap="round"
                    />
                    {/* Ribbon 5 - subtle bottom band */}
                    <path
                        d="M-100,420 C200,290 400,500 700,400 C900,320 1100,470 1600,370"
                        fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="60"
                        strokeLinecap="round"
                    />
                </svg>
            </div>

            <div className="ss-container">
                <div className="section-label">RECENT SUCCESS STORIES</div>
                <h2 className="ss-heading">Real Results for Real Businesses</h2>
                <p className="ss-subheading">
                    From CRM rollouts to full-stack builds - here's how we help clients level up.
                </p>

                {/* ── Timeline ── */}
                <div className="ss-timeline">
                    {/* Vertical connecting line */}
                    <div className="ss-tl-line" />

                    {stories.map((story, i) => (
                        <div
                            key={i}
                            className="ss-tl-item"
                            style={{ "--accent": story.accentColor, "--delay": `${i * 180}ms` }}
                            ref={(el) => (itemRefs.current[i] = el)}
                        >
                            {/* Logo dot on the line */}
                            <div className="ss-tl-dot-wrap">
                                <div className="ss-tl-dot" style={{ borderColor: story.accentColor }}>
                                    <img
                                        src={story.logo}
                                        alt={`${story.client} logo`}
                                        className="ss-tl-logo"
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                            e.currentTarget.nextSibling.style.display = "flex";
                                        }}
                                    />
                                    <span className="ss-tl-emoji" style={{ display: "none" }}>
                                        {story.icon}
                                    </span>
                                </div>
                                {/* Step number below dot */}
                                <span className="ss-tl-number" style={{ color: story.accentColor }}>
                                    {story.number}
                                </span>
                            </div>

                            {/* Content card */}
                            <div className="ss-tl-body" style={{ borderColor: `${story.accentColor}30` }}>
                                {/* Top accent line */}
                                <div className="ss-tl-accent-bar" style={{ background: story.accentColor }} />

                                <div className="ss-tl-content">
                                    <p className="ss-card-category" style={{ color: story.accentColor }}>
                                        {story.category}
                                    </p>
                                    <h3 className="ss-card-client">{story.client}</h3>
                                    <p className="ss-card-headline">{story.headline}</p>
                                    <p className="ss-card-summary">{story.summary}</p>

                                    <div className="ss-card-tags">
                                        {story.tags.map((tag, j) => (
                                            <span key={j} className="ss-card-tag">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="ss-card-footer">
                                        <span
                                            className="ss-status-badge"
                                            style={{
                                                color: story.statusColor,
                                                borderColor: `${story.statusColor}44`,
                                                background: `${story.statusColor}14`,
                                            }}
                                        >
                                            <span className="ss-status-dot" style={{ background: story.statusColor }} />
                                            {story.status}
                                        </span>
                                        <Link to={story.link} className="ss-read-btn">
                                            Read Case Study <span className="ss-arrow">→</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Bottom Wave Divider — matches WHO WE ARE section (#F1F5F9) ── */}
            <div className="ss-wave-bottom">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0,40 C180,0 360,80 540,40 C720,0 900,80 1080,40 C1260,0 1440,60 1440,60 L1440,80 L0,80 Z"
                        fill="#F1F5F9"
                    />
                </svg>
            </div>
        </section>
    );
};

export default SuccessStories;
