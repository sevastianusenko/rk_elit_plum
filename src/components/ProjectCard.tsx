import Image from "next/image";
import Link from "next/link";
import { coverPhoto, monthLabel, photoSrc, place, projectHref, serviceLabel, type Project } from "@/lib/projects";

/** eager: the card is above the fold (first card of a list), so its photo should not lazy-load. */
export function ProjectCard({ project, headingLevel = 3, eager = false }: { project: Project; headingLevel?: 2 | 3; eager?: boolean }) {
  const cover = coverPhoto(project);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="pcard">
      <Link href={projectHref(project.slug)} className="pcard-link">
        <div className="pcard-img">
          <Image src={photoSrc(cover.out)} alt={cover.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px" {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})} />
        </div>
        <div className="pcard-body">
          <p className="pcard-service">{serviceLabel(project.service)}</p>
          <Heading className="pcard-title">{project.title}</Heading>
          <p className="pcard-meta">
            {[place(project), monthLabel(project.month)].filter(Boolean).join(" · ") || "Photos from the job"}
          </p>
        </div>
      </Link>
    </article>
  );
}
