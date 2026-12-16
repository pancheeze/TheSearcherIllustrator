import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-wrap">
      <div className="page-intro">
        <p className="eyebrow">404 / FILE MISSING</p>
        <h1>Nothing on this page.</h1>
        <p className="page-copy">This file isn’t in the archive.</p>
      </div>
      <Link className="button button-red" href="/">BACK TO HOME ↗</Link>
    </div>
  );
}
