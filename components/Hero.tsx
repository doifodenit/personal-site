export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12 pt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-[var(--foreground)]">
          Senior Software Engineer
        </h1>
        <p className="text-xl sm:text-2xl text-[var(--muted)] mb-4">
          Specializing in Java, Spring Boot & Microservices
        </p>
        <p className="text-lg text-[var(--muted)] mb-8 max-w-2xl mx-auto">
          Building scalable, high-performance distributed systems for financial
          services and trading platforms with expertise in event-driven
          architectures and real-time data processing using Kafka
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-md font-medium transition-colors"
          >
            Get in Touch
          </a>
          <a
            href="/AmolDoifode(JavaDeveloper).pdf"
            download
            className="px-8 py-3 border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)]/10 rounded-md font-medium transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

