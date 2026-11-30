import { services } from "@/lib/content";

export default function Services() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-[1040px] px-8 py-20">
        <h2 className="mb-12 font-mono text-[15px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
          {services.eyebrow}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-12">
          {services.items.map((item) => (
            <div key={item.number} className="flex flex-col gap-3">
              <span className="font-mono text-[13px] text-accent">{item.number}</span>
              <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{item.title}</h3>
              <p className="text-pretty text-base text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
