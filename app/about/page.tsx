import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { studio } from "../../content/studio";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <article>
      <header className="hero detail-hero">
        <Image src={studio.image} alt="" fill sizes="100vw" preload />
        <div className="frame hero-inner">
          <h1>About Dewpicked</h1>
          <p>{studio.tagline}</p>
        </div>
      </header>
      <div className="frame reading">
        <h2>The studio</h2>
        <p>{studio.description}</p>
        <p>{studio.approach}</p>
        <Link className="text-link" href="/#projects">Explore the projects <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
