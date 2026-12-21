import { services } from "@/lib/content";

export default function Services() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-[1040px] px-8 py-20">
        <h2 className="mb-10 text-[clamp(26px,3.2vw,32px)] leading-[1.2] font-semibold tracking-[-0.02em]">
          {services.heading}
        </h2>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
          {services.items.map((item) => (
            <div key={item.title} className="flex flex-col gap-2 border-t border-border pt-5">
              <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{item.title}</h3>
              <p className="text-pretty text-base text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
