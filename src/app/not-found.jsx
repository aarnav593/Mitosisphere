import Link from "next/link";
import BouncingLogo from "@/components/BouncingLogo";

export const metadata = { title: "Page not found | Mitosisphere" };

export default function NotFound() {
  return (
    <section className="not-found">
      <BouncingLogo />
      <div className="not-found-message">
        <h1>Page not found</h1>
        <p className="lead">Maybe you were looking for one of my sister cells?</p>
        <Link className="btn btn-primary" href="/">Back to home</Link>
      </div>
    </section>
  );
}
