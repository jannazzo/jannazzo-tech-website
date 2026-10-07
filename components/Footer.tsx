"use cache";

import { EMAIL, MAILTO, site } from "@/lib/content";

export default async function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#2D3F53] bg-dark">
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4 px-8 py-7">
        <span className="text-sm text-dark-muted">
          © {year} {site.legalName} · A product of{" "}
          <a
            href={site.ownerUrl}
            target="_blank"
            rel="noopener"
            className="text-dark-body transition-colors duration-150 ease-in-out hover:text-dark-link-hover"
          >
            {site.ownerName}
          </a>
        </span>
        <a
          href={MAILTO}
          className="text-sm text-dark-muted transition-colors duration-150 ease-in-out hover:text-dark-body"
        >
          {EMAIL}
        </a>
      </div>
    </footer>
  );
}
