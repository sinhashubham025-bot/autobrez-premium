"use client";

/**
 * App Router global error boundary. Renders its own <html>/<body> because it
 * replaces the root layout when a top-level error occurs.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
          color: "#f5f1e8",
          fontFamily: "system-ui, sans-serif",
          padding: "1.5rem",
        }}
      >
        <div style={{ maxWidth: "28rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            Something went wrong
          </h1>
          <p style={{ opacity: 0.7, marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            An unexpected error occurred. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              borderRadius: "9999px",
              border: "none",
              padding: "0.75rem 1.75rem",
              fontWeight: 600,
              cursor: "pointer",
              background: "linear-gradient(135deg,#e6c878,#c9a14a,#a67c2e)",
              color: "#0a0a0b",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
