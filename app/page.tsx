import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "../components/site";
import { projects, studio } from "../content/studio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={studio.image} alt="" fill sizes="100vw" preload />
        <div className="frame hero-inner">
          <h1>DEWPICKED</h1>
          <p>{studio.tagline}</p>
          <a href="#projects" className="hero-link">Explore the projects <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className="frame projects" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <h2 id="projects-title">The Projects</h2>
          <span aria-hidden="true" />
        </div>
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </section>
      <section className="studio-note">
        <div className="frame">
          <h2>About Dewpicked</h2>
          <p>{studio.description}</p>
          <Link className="text-link" href="/about">About the studio <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
