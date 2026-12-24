import Link from "next/link";

/** The blue pill button. On hover it hops once while a marker line draws itself around it (.cta in globals.css), in the color of `--cta-line`.
 *  `secondary` is the outlined version, for a second button beside a blue one.
 *  The link itself stays still, so the pill can't hop out from under the cursor. */
export default function CtaButton({ href, children, newTab = false, secondary = false, onNavigate }: { href: string; newTab?: boolean; secondary?: boolean } & Pick<React.ComponentProps<typeof Link>, "children" | "onNavigate">) {
  return (
    <Link href={href} onNavigate={onNavigate} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })} className={`cta inline-block rounded-full font-sans text-base leading-snug font-bold ${secondary ? "text-current" : "text-[#181a18]"}`}>
      <span className={`cta-pill relative flex items-center gap-2 rounded-full px-5.5 py-2.5 ${secondary ? "inset-ring-2 inset-ring-current/50" : "bg-[#7EC8E3]"}`}>
        <svg aria-hidden="true" className="cta-line"><rect width="100%" height="100%" rx="21" pathLength="1" /></svg>
        {children}
      </span>
    </Link>
  );
}
