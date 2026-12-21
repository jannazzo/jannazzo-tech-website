import { EMAIL, MAILTO, site } from "@/lib/content";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1040px] items-center justify-between gap-4 px-8 py-7">
      <div className="flex items-center gap-2.5">
        <div className="h-2.5 w-2.5 rounded-[2px] bg-accent" aria-hidden="true" />
        <span className="text-base font-semibold tracking-[-0.01em]">{site.name}</span>
      </div>
      <a
        href={MAILTO}
        className="inline-flex min-h-11 items-center font-mono text-[13px] text-accent underline-offset-4 transition-colors duration-150 ease-in-out hover:text-primary hover:underline"
      >
        {EMAIL}
      </a>
    </header>
  );
}
