import Image from "next/image";
import Link from "next/link";
import CtaButton from "./components/CtaButton";
import lost from "../assets/about/paco-lost.webp";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-center px-6 pt-24 pb-12 text-center">
      {/* 404, with a lost me standing in for the 0 */}
      <h1 className="flex items-center gap-[0.05em] font-bold text-[#181a18]" style={{ fontSize: "min(37vw * var(--zoom-fix), 38vh * var(--zoom-fix), 20.5rem)", lineHeight: 0.8 }}>
        <span>4</span>
        <span className="sr-only">0</span>
        {/* As wide as his body, so he's centred and the question mark hangs over the second 4 */}
        <span className="w-[0.77em]">
          {/* Hidden from keyboards and screen readers, which have the button below */}
          <Link href="/" aria-hidden="true" tabIndex={-1} className="cast block w-[0.89em]" data-cursor="Take me home!">
            <Image src={lost} alt="" loading="eager" sizes="min(33vw, 34vh, 292px)" className="w-full h-auto" />
          </Link>
        </span>
        <span>4</span>
      </h1>
      <p className="font-sans text-[#181a18]/60 mt-8" style={{ fontSize: "clamp(1.25rem, 2.5vw * var(--zoom-fix), 2rem)", fontWeight: 400 }}>
        This page doesn&apos;t exist.
      </p>
      <div className="mt-8"><CtaButton href="/">Back to Home</CtaButton></div>
    </main>
  );
}
