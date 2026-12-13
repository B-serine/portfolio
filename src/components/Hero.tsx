"use client";
import { motion } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import NetworkButterfly from "./NetworkButterfly";

export default function Hero() {
  const words = profile.headline.split(" ");
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="dark-zone relative overflow-hidden bg-deep text-white">
      <div aria-hidden="true" className="absolute -top-40 -right-32 size-[42rem] rounded-full bg-royal/45 blur-[130px]" />
      <div aria-hidden="true" className="absolute -bottom-52 -left-40 size-[34rem] rounded-full bg-pink/20 blur-[130px]" />

      <div className="wrap relative grid min-h-[100svh] items-center gap-6 pt-24 pb-24 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p {...rise(0)} className="font-semibold tracking-[0.14em] text-pink">
            {profile.name.toUpperCase()}
          </motion.p>
          <motion.p {...rise(0.05)} className="mt-1 text-lavender">{profile.title}</motion.p>
          <h1 className="mt-6 text-[clamp(2.7rem,7vw,5.2rem)] font-medium">
            {words.map((word, i) => (
              <span key={i}>
                <motion.span className="inline-block" {...rise(0.12 + i * 0.07)}>{word}</motion.span>{" "}
              </span>
            ))}
          </h1>
          <motion.p {...rise(0.5)} className="mt-6 max-w-lg text-lg leading-relaxed text-blush/85">
            {profile.intro}
          </motion.p>
          <motion.div {...rise(0.6)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-pink">Explore My Work</a>
            <a href="#contact" className="btn btn-line"><Mail size={18} aria-hidden="true" />Let&apos;s Connect</a>
          </motion.div>
        </div>
        <motion.div
          className="h-[20rem] sm:h-[26rem] lg:h-[36rem]"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <NetworkButterfly />
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-sm text-lavender">
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={16} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
