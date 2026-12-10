import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" aria-labelledby="nf-title" style={{ minHeight: "100svh", borderBottom: 0 }}>
      <div className="wrap">
        <p className="label mono">Error 404</p>
        <h1 className="page-title" id="nf-title">
          No such page in this viewbook
        </h1>
        <p className="lede" style={{ marginTop: 24 }}>
          The viewbook has one page for each of the 16 weeks and one for each project.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Go to the start
          </Link>
          <Link href="/#schedule" className="btn btn-quiet">
            See all 16 weeks
          </Link>
        </div>
      </div>
    </section>
  );
}
