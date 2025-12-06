export default function Footer() {
  return (
    <footer
      className="py-8 px-6 sm:px-8 lg:px-12 border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} Amol Doifode. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

