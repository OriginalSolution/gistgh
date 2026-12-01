import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: "32px 0" }}>
      <section className="empty">
        <h1>That page is not on the desk</h1>
        <p>
          <Link href="/">Back to the front page</Link>
        </p>
      </section>
    </main>
  );
}
