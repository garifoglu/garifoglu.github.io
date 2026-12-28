import Container from "../atoms/Container";
import { materials } from "@/utils/Materials";

export default function Materials() {
  return (
    <Container id="Materials">
      <h2>Learning materials I designed</h2>
      {/* To add or change materials, please go to: utils/Materials.ts */}
      <div className="grid grid-cols-1 gap-6">
        {materials.map((item) => (
          <article
            key={item.title}
            className="grid gap-8 rounded-md border-[1px] border-gray bg-panel p-6 transition-all duration-300 hover:border-accent/60 hover:shadow-[0_8px_40px_rgb(var(--accent)/0.15)] md:p-8 lg:grid-cols-2"
          >
            <div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} (opens in a new tab)`}
                className="block self-start overflow-hidden rounded-md border-[1px] border-gray"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full transition-transform duration-500 hover:scale-105"
                />
              </a>
              {item.imageCredit && (
                <p className="pt-2 text-xs text-white/70">
                  {item.imageCredit.text},{" "}
                  <a
                    href={item.imageCredit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/70"
                  >
                    {item.imageCredit.license}
                  </a>
                </p>
              )}
            </div>
            <div>
              <p className="pb-2 text-sm tracking-widest text-accent">
                {item.meta}
              </p>
              <p className="pb-3 text-lg font-normal leading-tight">
                {item.title}
              </p>
              <p className="pb-4 text-base text-white/80">{item.desc}</p>
              <ul className="space-y-2 pb-4 text-sm leading-relaxed text-white/80">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-accent">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="pb-6 text-sm text-white/80">{item.madeWith}</p>
              <div className="flex flex-wrap gap-2 pb-6">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border-[1px] border-gray px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-black no-underline transition-opacity hover:opacity-80"
                >
                  Open the course
                </a>
                {item.source && (
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-[1px] border-white/40 px-6 py-3 text-sm no-underline transition-colors hover:border-accent hover:text-accent"
                  >
                    Source on GitHub
                  </a>
                )}
              </div>
              {item.note && (
                <p className="pt-4 text-sm text-white/70">{item.note}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
