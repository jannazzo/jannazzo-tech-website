"use cache";

import { site } from "@/lib/content";

export default async function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#2D3F53] bg-dark">
      <div className="mx-auto max-w-[1040px] px-8 py-7">
        <span className="text-sm text-dark-body">
          © {year} {site.legalName}
        </span>
      </div>
    </footer>
  );
}
