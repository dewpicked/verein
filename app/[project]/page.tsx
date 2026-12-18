import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../content/studio";

type Props = { params: Promise<{ project: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ project: slug }));
}

async function resolveProject(params: Props["params"]) {
  const { project } = await params;
  return projects.find(({ slug }) => slug === project) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await resolveProject(params);
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/${project.slug}`,
      images: [{ url: project.image, alt: project.alt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await resolveProject(params);
  return (
    <article>
      <header className="hero detail-hero">
        <Image src={project.image} alt={project.alt} fill sizes="100vw" preload />
        <div className="frame hero-inner">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.tagline}</p>
        </div>
      </header>
      <div className="frame reading">
        <h2>About the project</h2>
        <p>{"introduction" in project ? project.introduction : project.description}</p>
        {"background" in project && (
          <section className="mt-10">
            <h2>Background</h2>
            <p>{project.background}</p>
          </section>
        )}
        <Link className="text-link" href="/#projects"><span aria-hidden="true">←</span> All projects</Link>
      </div>
    </article>
  );
}
