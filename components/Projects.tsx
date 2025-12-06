export default function Projects() {
  const projects = [
    {
      title: "Cash Equity Trading System",
      description:
        "Developed a large-scale Cash Equity Trading Platform supporting the complete trade lifecycle from order capture and validation to post-trade settlement. The system was designed for high availability, low latency, and fault tolerance, serving as a critical component in the bank’s front-to-back trading ecosystem.",
      technologies: [
        "Java",
        "Spring Boot",
        "Kafka",
        "Oracle",
        "GemFire",
        "Microservices",
        "Tekton",
        "Harness",
        "Autosys",
        "APIGEE",
        "PSG",
        "Kubernetes",
        "OpenShift",
        "Docker",
        "Jenkins",
      ],
    },
    {
      title: "OMS - Low-latency – Trading",
      description:
        "Developed a low-latency, event-driven Order Management System (OMS) to handle the complete order lifecycle — from capture and validation to execution and settlement — for equity trading. The system was built on state-machine–driven microservices architecture ensuring ultra-fast order processing, fault tolerance, and high availability for global trading operations.",
      technologies: [
        "Java",
        "Spring Boot",
        "Microsoft Ambrosia",
        "Chronicle Queue",
        "Kafka",
        "Oracle",
        "FSM",
        "Maven",
        "Autosys",
        "Jenkins",
        "Docker",
        "Kubernetes",
        "OpenShift",
        "APIGEE",
        "PSG",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-[var(--foreground)] text-center">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--card-border)",
              }}
            >
              <h3 className="text-xl font-semibold mb-3 text-[var(--foreground)]">
                {project.title}
              </h3>
              <p className="text-[var(--muted)] mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 rounded text-xs"
                    style={{
                      backgroundColor: "var(--section-bg)",
                      color: "var(--muted)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
