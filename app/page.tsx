import Footer from "@/components/Footer";
import { EMAIL, MAILTO, intro, recentWork, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-[640px] px-6 pt-20 pb-16 sm:pt-28">
        <p className="text-[15px] font-semibold tracking-[-0.01em]">{site.name}</p>

        <h1 className="mt-14 text-balance text-[clamp(24px,3.6vw,30px)] leading-[1.3] font-medium tracking-[-0.015em]">
          {intro.lead}
        </h1>
        <p className="mt-5 text-pretty text-ink-muted">{intro.body}</p>

        <section className="mt-14">
          <h2 className="text-[13px] font-medium text-ink-subtle">{recentWork.heading}</h2>
          <ul className="mt-3 border-t border-border">
            {recentWork.items.map((item) => (
              <li key={item} className="border-b border-border py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-14">
          <a
            href={MAILTO}
            className="underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-ink"
          >
            {EMAIL}
          </a>
        </p>
      </main>
      <Footer />
    </>
  );
}
