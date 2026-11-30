"use cache";

import { site } from "@/lib/content";

export default async function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-[640px] px-6 pb-12">
      <p className="text-[13px] text-ink-subtle">
        © {year} {site.legalName}
      </p>
    </footer>
  );
}
