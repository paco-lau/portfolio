"use client";

import { motion } from "framer-motion";
import type { Project } from "../lib/projects";
import Print from "./Print";

const ease = [0.22, 1, 0.36, 1] as const;

/** `still`: no fading up, for prints that a filter brings back */
export default function ProjectGridCard({ num, title, sub, banner, categories, pinned, current, hover, i, featuredIn, still }: Project & { i: number; featuredIn?: string; still?: boolean }) {
  return (
    <motion.div
      initial={!still && { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease }}
    >
      <Print href={`/work/${num}`} title={title} sub={sub} banner={banner} tags={categories} hover={hover} i={i} sticker={pinned ? featuredIn ? `Featured in ${featuredIn}` : "Featured" : current ? "In progress" : ""} />
    </motion.div>
  );
}
