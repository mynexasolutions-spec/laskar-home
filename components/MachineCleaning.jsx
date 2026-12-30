import Image from "next/image";
import SectionHead from "./SectionHead";
import { machinePhotos, machineVideos } from "@/lib/data";

export default function MachineCleaning({ tint = false }) {
  return (
    <section className={`section ${tint ? "tint" : ""}`} id="machine-cleaning">
      <div className="wrap">
        <SectionHead eyebrow="Machine Cleaning" title="Deep Cleaning, Powered by Machines" text="Scrubbing machines lift the dirt that a mop leaves behind." />
        <div className="shots">
          {machinePhotos.map((p) => (
            <figure className="shot reveal" key={p.img}>
              <Image src={`/images/${p.img}.jpg`} alt={p.alt} fill sizes={p.sizes} />
              <figcaption><strong>{p.title}</strong><span>{p.text}</span></figcaption>
            </figure>
          ))}
        </div>
        {machineVideos.length > 0 && (
          <div className="clips">
            {machineVideos.map((v) => (
              <figure className="clip reveal" key={v.file}>
                <video controls autoPlay loop muted playsInline preload="metadata" poster={`/images/${v.poster}.jpg`} aria-label={v.title}>
                  <source src={`/videos/${v.file}`} type="video/mp4" />
                  Your browser does not support this video.
                </video>
                <figcaption>{v.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
