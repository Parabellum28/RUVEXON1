"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main style={{ fontFamily: "system-ui, sans-serif", padding: "80px 24px", textAlign: "center" }}>
          <h1>Something went wrong</h1>
          <p>The RUVEXON website encountered an unexpected error.</p>
          <button onClick={reset} type="button">Try again</button>
        </main>
      </body>
    </html>
  );
}
