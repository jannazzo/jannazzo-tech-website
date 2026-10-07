import { MAILTO, hero } from "@/lib/content";

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1040px] px-8 pt-24 pb-[110px]">
      <h1 className="max-w-[720px] text-balance text-[clamp(38px,5.5vw,60px)] leading-[1.08] font-semibold tracking-[-0.025em]">
        {hero.heading}
      </h1>
      <p className="mt-7 max-w-[560px] text-pretty text-[19px] leading-[1.65] text-ink-muted">
        {hero.lede}
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-[18px]">
        <a
          href={MAILTO}
          className="inline-block rounded-lg bg-primary px-[26px] py-[13px] text-base font-medium text-bg transition-colors duration-150 ease-in-out hover:bg-primary-hover"
        >
          {hero.cta}
        </a>
      </div>
    </section>
  );
}
