import { process } from "@/lib/content";

export default function Process() {
  return (
    <section className="mx-auto max-w-[1040px] px-8 py-20">
      <h2 className="mb-12 font-mono text-[15px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
        {process.eyebrow}
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8">
        {process.steps.map((step) => (
          <div
            key={step.title}
            className="flex flex-col gap-2.5 rounded-[10px] border border-border bg-surface p-7"
          >
            <h3 className="text-[17px] font-semibold">{step.title}</h3>
            <p className="text-pretty text-[15px] text-ink-muted">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
