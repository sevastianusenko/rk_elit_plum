import { articles } from "@/lib/blog";
import { coverPhoto, projects, type Project } from "@/lib/projects";

// Each article gets a photo from one of the jobs it links to, and no two articles share a job,
// so the articles hub, the home page and the article itself all show the same picture for it.
const used = new Set<string>();
const covers = new Map(
  articles.map((a) => {
    const jobs = a.projects
      .map((id) => projects.find((p) => p.id === id))
      .filter((p): p is Project => p !== undefined);
    const job = jobs.find((p) => !used.has(p.id)) ?? jobs[0];
    if (job) used.add(job.id);
    return [a.slug, job ? { job, photo: coverPhoto(job) } : null] as const;
  }),
);

/** The job and photo that stand for this article, or null when it links to no job. */
export const articleCover = (slug: string) => covers.get(slug) ?? null;
