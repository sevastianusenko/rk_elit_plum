import Image from "next/image";
import { Carousel } from "@/components/Carousel";
import { ThumbtackLink } from "@/components/ThumbtackLink";
import { customerPhotos } from "@/lib/customer-photos";

// A row of photos customers posted with their Thumbtack reviews. Each opens full size in a new tab.
export function CustomerPhotos() {
  return (
    <section className="section" aria-labelledby="cust-photos-title">
      <div className="wrap">
        <Carousel
          className="cust-car"
          title="Photos our customers took"
          titleId="cust-photos-title"
          sub={
            <>
              {customerPhotos.length} photos customers posted on our <ThumbtackLink>Thumbtack profile</ThumbtackLink>,
              not ours.
            </>
          }
        >
          {customerPhotos.map((p) => (
            <li key={p.src}>
              <figure className="cust-photo">
                <a href={p.src} target="_blank" rel="noopener">
                  <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 760px) 70vw, 300px" />
                  <span className="sr-only"> (opens full size in a new tab)</span>
                </a>
                <figcaption>{p.alt}</figcaption>
              </figure>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
