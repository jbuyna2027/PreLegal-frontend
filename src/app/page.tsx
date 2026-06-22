import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "640px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>PreLegal</h1>
      <p style={{ color: "#555", marginBottom: "2rem" }}>Legal document tools for everyday use.</p>

      <nav>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <li>
            <Link
              href="/nda"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1rem",
                fontWeight: 500,
                color: "#1a1a2e",
                textDecoration: "none",
                padding: "0.75rem 1.25rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                transition: "border-color 0.15s",
              }}
            >
              Mutual NDA Creator &rarr;
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
