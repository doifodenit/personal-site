export default function Skills() {
  const skillCategories = [
    {
      title: "Programming & Frameworks",
      skills: [
        "Java (8–17)",
        "Spring Boot",
        "Spring Security",
        "Spring Batch",
        "Ambrosia (Low-Latency)",
        "Chronicle Queue",
        "RESTful APIs",
        "Microservices Architecture",
        "Spring WebFlux(Beginner)",
      ],
    },
    {
      title: "System Architecture & Design",
      skills: [
        "Distributed Systems",
        "High Availability",
        "Low-Latency Systems",
        "Event-Driven Microservices",
        "Performance Optimization",
        "Scalability",
        "Fault Tolerance",
      ],
    },
    {
      title: "Messaging & Streaming",
      skills: ["Kafka", "Event-Driven Architectures", "Message Queues"],
    },
    {
      title: "Databases & Tools",
      skills: [
        "Oracle",
        "MySQL",
        "GemFire Cache",
        "Spring JPA",
        "Hibernate",
        "Spring Data",
        "MongoDB (Beginner)",
      ],
    },
    {
      title: "DevOps & CI/CD",
      skills: [
        "Kubernetes",
        "Docker",
        "OpenShift",
        "Tekton",
        "Harness",
        "uDeploy",
        "Jenkins",
        "TeamCity",
        "Git",
        "Maven",
        "Gradle",
      ],
    },
    {
      title: "Tools & Monitoring",
      skills: [
        "JIRA",
        "Confluence",
        "Swagger",
        "Postman",
        "Kibana",
        "Splunk",
        "AppDynamics",
        "Prometheus & Grafana (Beginner)",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-[var(--foreground)] text-center">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-sm border"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--card-border)",
              }}
            >
              <h3 className="text-xl font-semibold mb-4 text-[var(--foreground)]">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 rounded-md text-sm font-medium"
                    style={{
                      backgroundColor: "var(--accent-light)",
                      color: "white",
                      opacity: 0.9,
                    }}
                  >
                    {skill}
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
