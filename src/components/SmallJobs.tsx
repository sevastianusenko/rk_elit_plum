import Image from "next/image";
import Link from "next/link";
import { areaHref } from "@/lib/areas";
import { cityForProject } from "@/lib/cities";
import { monthLabel, photoSrc, place, regionName, serviceLabel, type Project } from "@/lib/projects";
import { serviceHref } from "@/lib/services";

/**
 * "Smaller jobs": group C jobs, which have no page of their own. Two photos (first and last), the title,
 * and links to the service page and the town (or region) page, so the photos still feed those pages.
 */
export function SmallJobs({
  jobs,
  title = "Smaller jobs",
  intro,
  showArea = true,
  here,
  level = 2,
}: {
  jobs: Project[];
  title?: string;
  intro?: string;
  showArea?: boolean;
  /** Href of the page the gallery sits on, so a job's town doesn't link back to it. */
  here?: string;
  /** 3 when the gallery sits inside another section (service pages), so it doesn't take an H2. */
  level?: 2 | 3;
}) {
  if (jobs.length === 0) return null;
  return (
    <div className="small-jobs">
      {level === 2 ? <h2 id="small-jobs-title">{title}</h2> : <h3 className="small-jobs-h3">{title}</h3>}
      {intro && <p className="small-jobs-intro">{intro}</p>}
      <ul className="small-grid">
        {jobs.map((p) => {
          const shots = p.photos.length > 1 ? [p.photos[0], p.photos.at(-1)!] : p.photos;
          const city = cityForProject(p);
          const target = city ? areaHref(city.slug) : p.region ? areaHref(p.region) : null;
          const areaLink = target && target !== here ? target : null;
          const where = place(p);
          return (
            <li key={p.id} className="small-job">
              <div className="small-shots">
                {shots.map((ph) => (
                  <figure key={ph.out}>
                    <div className="small-img">
                      <Image src={photoSrc(ph.out)} alt={ph.alt} fill sizes="(max-width: 760px) 50vw, 190px" />
                    </div>
                    <figcaption>{ph.stage === "before" ? "Before" : ph.stage === "after" ? "After" : "On the job"}</figcaption>
                  </figure>
                ))}
              </div>
              {level === 2 ? <h3>{p.title}</h3> : <h4>{p.title}</h4>}
              <p className="small-meta">
                <Link href={serviceHref(p.service)}>{serviceLabel(p.service)}</Link>
                {showArea && where && (
                  <>
                    {" · "}
                    {areaLink ? <Link href={areaLink}>{where}</Link> : where}
                  </>
                )}
                {!where && p.region && showArea && <> · {regionName(p.region)}</>}
                {monthLabel(p.month) && <> · {monthLabel(p.month)}</>}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
