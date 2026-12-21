import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { notFound, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[1040px] flex-1 px-8 pt-24 pb-[110px]">
        <h1 className="text-[clamp(38px,5.5vw,60px)] leading-[1.08] font-semibold tracking-[-0.025em]">
          {notFound.heading}
        </h1>
        <p className="mt-7 text-[19px] leading-[1.65] text-ink-muted">{notFound.body}</p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center text-accent underline underline-offset-4 transition-colors duration-150 ease-in-out hover:text-primary"
        >
          {notFound.link}
        </Link>
      </main>
      <Footer />
    </div>
  );
}
