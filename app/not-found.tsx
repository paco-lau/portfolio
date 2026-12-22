import Image from "next/image";
import Link from "next/link";
import lost from "../assets/about/paco-lost.webp";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-center px-6 pt-24 pb-12 text-center">
      {/* 404, with a lost me standing in for the 0 */}
      <h1 className="flex items-center gap-[0.05em] font-bold text-[#7EC8E3]" style={{ fontSize: "min(37vw, 38vh, 20.5rem)", lineHeight: 0.8 }}>
        <span>4</span>
        <span className="sr-only">0</span>
        {/* As wide as his body, so he's centred and the question mark hangs over the second 4 */}
        <span className="w-[0.74em]">
          <span className="cast block w-[0.89em]">
            <Image src={lost} alt="" loading="eager" sizes="min(33vw, 34vh, 292px)" className="w-full h-auto" />
          </span>
        </span>
        <span>4</span>
      </h1>
      <p className="font-sans text-[#181a18]/60 mt-8" style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)", fontWeight: 400 }}>
        This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="font-sans mt-8 transition-opacity hover:opacity-75"
        style={{ fontSize: "15px", fontWeight: 600, padding: "14px 32px", borderRadius: "999px", backgroundColor: "#181a18", color: "#F5F0E8" }}
      >
        ← Back Home
      </Link>
    </main>
  );
}
