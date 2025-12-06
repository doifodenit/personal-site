export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 sm:px-8 lg:px-12"
      style={{ backgroundColor: "var(--section-bg)" }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-[var(--foreground)]">About Me</h2>
        <div className="space-y-6 text-lg text-[var(--muted)] leading-relaxed">
          <p>
            I am a Senior Software Engineer with over 8 years of experience in
            designing and developing enterprise-grade applications using Java
            and Spring Boot. My expertise lies in building robust microservices
            architectures and high-performance distributed systems for
            financial services, trading platforms, and global data analytics.
          </p>
          <p>
            I specialize in event-driven architectures and real-time data
            processing using Apache Kafka, enabling systems to handle high
            throughput and maintain data consistency across distributed
            environments. I have extensive experience with technologies including
            Spring Boot, Kafka, Oracle, GemFire, Apache Spark, and modern CI/CD
            tools like Tekton and Harness.
          </p>
          <p>
            Throughout my career, I have led development of critical trading
            platforms, market data systems, and financial transaction processing
            platforms for major global clients. I have a proven track record of
            delivering secure, scalable, and performance-optimized solutions,
            recognized with performance awards for exceptional technical delivery
            and business impact. I am passionate about clean code, system
            architecture, and staying current with the latest technologies in the
            Java ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
}

