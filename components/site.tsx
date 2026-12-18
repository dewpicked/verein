import Image from "next/image";
import Link from "next/link";
import { projects, studio, type Project } from "../content/studio";

export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" width="23" height="23">
      <path d="M16 2C14 9 10 14 10 20a6 6 0 0012 0c0-6-4-11-6-18Z"/>
      <path d="M16 12v18M6 17h20M16 15l-4 4m4-4 4 4"/>
    </svg>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="frame flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <Link href="/" className="brand"><Mark /> <span>DEWPICKED</span></Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-x-7 gap-y-3">
          <Link href="/">Home</Link>
          {projects.map(({ slug, title }) => <Link key={slug} href={`/${slug}`}>{title}</Link>)}
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame flex flex-wrap items-center justify-between gap-5">
        <Link href="/" className="brand"><Mark /> <span>DEWPICKED</span></Link>
        <p>{studio.tagline}</p>
      </div>
    </footer>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/${project.slug}`} className="project-art" tabIndex={-1} aria-hidden="true">
        <Image src={project.image} alt="" fill sizes="(max-width: 760px) 100vw, 60vw" />
      </Link>
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="tagline">{project.tagline}</p>
        <p className="description">{project.description}</p>
        <Link className="text-link" href={`/${project.slug}`}>Explore {project.title} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
