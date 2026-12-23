"use client";

import Link from "next/link";

/** My name in the footer. Next leaves the scroll alone when it's clicked on the home page itself, so this goes to the top, like the one in the navbar */
export default function HomeLink({ children, className }: { children: React.ReactNode; className: string }) {
  return <Link href="/" data-cursor="Home" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className={className}>{children}</Link>;
}
