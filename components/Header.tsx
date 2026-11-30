import { EMAIL, MAILTO, site } from "@/lib/content";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-[1040px] items-center justify-between px-8 py-7">
      <div className="flex items-center gap-2.5">
        <div className="h-2.5 w-2.5 rounded-[2px] bg-accent" aria-hidden="true" />
        <span className="text-base font-semibold tracking-[-0.01em]">{site.name}</span>
      </div>
      <a
        href={MAILTO}
        className="rounded-md border border-[#D7DEE6] bg-surface px-3.5 py-2 font-mono text-[13px] text-accent transition-[border-color,color] duration-150 ease-in-out hover:border-accent hover:text-primary"
      >
        {EMAIL}
      </a>
    </header>
  );
}
