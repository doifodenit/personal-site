export default function Experience() {
  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Citicorp Services India Pvt Ltd",
      period: "Jan 2022 - Oct 2025",
      description: [
        "Led development of Cash Equity Trading Platform and Order Management System (OMS), enabling seamless front-to-back trade lifecycle management",
        "Designed and implemented high-performance microservices using Java, Spring Boot, Kafka, Oracle, and GemFire, ensuring low-latency trade execution and high system availability",
        "Contributed to the architecture and optimization of distributed systems, improving scalability and fault tolerance across trading modules",
        "Built and maintained automated CI/CD pipelines using Tekton, Harness, and Autosys, streamlining releases and reducing deployment time",
        "Partnered with cross-functional teams (trading, QA, DevOps) to deliver secure, compliant, and production-grade solutions in fast-paced Agile environments",
        "Recognized with two performance awards - Gold Award and Bronze Award - for exceptional technical delivery and business impact",
      ],
    },
    {
      title: "Specialist Software Engineer",
      company: "L&T Infotech",
      period: "April 2021 - Dec 2021",
      description: [
        "Led end-to-end development of the Worldwide Market Data Platform for Procter & Gamble (P&G), processing large-scale global sales data to power real-time analytical dashboards for policy and business decision-makers",
        "Built and optimized microservices and RESTful APIs using Java, Spring Boot, and Kafka, enabling seamless data integration across multiple regional data sources and third-party systems",
        "Designed data ingestion and transformation pipelines with Oracle and Apache Spark, improving data processing performance and scalability for high-volume datasets",
        "Ensured data security, integrity, and compliance with enterprise standards across distributed environments",
        "Collaborated with cross-functional teams to enhance system reliability, performance, and user experience, supporting global analytics and decision-making for P&G",
      ],
    },
    {
      title: "Member of Technical Staff",
      company: "TIBCO Software India Pvt. Ltd",
      period: "Sep 2019 - April 2021",
      description: [
        "Contributed to the Grid Server Platform, processing large-scale financial transaction data for major global FinTech clients, ensuring high reliability and scalability",
        "Developed and maintained Spring Boot based RESTful web services, covering end-to-end SDLC from design and development to testing, deployment, and post-production support",
        "Worked closely with L3 production support teams to analyze, troubleshoot, and resolve critical production issues and hotfixes, ensuring minimal downtime and business continuity",
        "Improved system performance and throughput through database query optimization, caching mechanisms, and service-level tuning",
        "Collaborated with QA, DevOps, and business stakeholders to deliver secure, stable, and performance-optimized backend services in a high-volume production environment",
      ],
    },
    {
      title: "Senior Software Developer",
      company: "GlobalLogic Inc",
      period: "May 2019 - Sep 2019",
      description: [
        "Worked on SmartIT, an IT Service Management (ITSM) platform, developing new features and enhancements for enterprise clients",
        "Designed and implemented RESTful APIs using Java and Spring Boot, integrating multiple internal systems and third-party tools to improve service workflows and automation",
        "Collaborated with cross-functional teams including product, QA, and UI to deliver high quality, scalable backend solutions aligned with business requirements",
        "Contributed to code optimization, testing, and deployment, ensuring reliable and maintainable production systems",
        "Supported end-to-end SDLC activities, from requirement analysis to post-release validation in Agile delivery environments",
      ],
    },
    {
      title: "Software Developer",
      company: "T&M Services Consulting Pvt Ltd",
      period: "July 2017 - April 2019",
      description: [
        "Worked with start-up where handled things from setting up the server, design UX, develop it using WordPress, Magento, JavaScript, HTML & CSS",
        "Developed the Resilience Investment Tracking System for the United Nations, enabling global donors to track fund utilization across NGOs and social initiatives, including education, disaster relief, and community development",
        "Built the application from scratch using Java, Spring Boot, and RESTful Web Services, ensuring reliability, scalability, and secure data exchange",
        "Gained strong hands-on experience in backend development, API design, and deployment on enterprise environments",
        "Collaborated with analysts and QA teams to deliver high-quality releases and support system rollout to global stakeholders",
        "Strengthened technical foundation in Spring Boot, REST APIs, version control, and server deployment, forming a base for future enterprise-scale projects",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 px-6 sm:px-8 lg:px-12"
      style={{ backgroundColor: "var(--section-bg)" }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-[var(--foreground)]">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-sm border"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--card-border)",
              }}
            >
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                  {exp.title}
                </h3>
                <p className="text-lg font-medium" style={{ color: "var(--accent)" }}>
                  {exp.company}
                </p>
                <p className="text-sm text-[var(--muted)]">{exp.period}</p>
              </div>
              <ul className="list-disc list-inside space-y-2 text-[var(--muted)]">
                {exp.description.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

