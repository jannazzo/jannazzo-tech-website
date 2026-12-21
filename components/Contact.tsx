import { EMAIL, MAILTO, contact } from "@/lib/content";

export default function Contact() {
  return (
    <section className="bg-dark">
      <div className="mx-auto flex max-w-[1040px] flex-col items-start gap-5 px-8 py-[88px]">
        <h2 className="max-w-[560px] text-balance text-[clamp(28px,4vw,40px)] font-semibold tracking-[-0.02em] text-dark-heading">
          {contact.heading}
        </h2>
        <p className="max-w-[480px] text-pretty text-[17px] text-dark-body">{contact.body}</p>
        <a
          href={MAILTO}
          className="mt-1 inline-flex min-h-11 items-center underline decoration-[#45607D] underline-offset-8 font-mono text-[clamp(17px,2.5vw,22px)] text-dark-link transition-colors duration-150 ease-in-out hover:decoration-dark-link hover:text-dark-link-hover"
        >
          {EMAIL}
        </a>
      </div>
    </section>
  );
}
