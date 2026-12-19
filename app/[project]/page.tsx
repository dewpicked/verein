import { Verein } from "../../components/verein";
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
  const teaser = project.slug === "der-verein";
  const description = teaser
    ? "Prague, 1888. An invitation to Der Verein, an investigative tabletop roleplaying game of historical mystery and occult horror."
    : project.description;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/${project.slug}` },
    openGraph: {
      title: project.title,
      description,
      url: `/${project.slug}`,
      images: [teaser
        ? { url: "/images/der-verein/townhouse.jpg", alt: "A gaslit Prague townhouse at dusk" }
        : { url: project.image, alt: project.alt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await resolveProject(params);
  if (project.slug === "der-verein") return <Verein />;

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
        <p>{"introduction" in project && typeof project.introduction === "string" ? project.introduction : project.description}</p>
        {"background" in project && typeof project.background === "string" && (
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
