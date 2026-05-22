"use client";

import { motion } from "framer-motion";
import {
  CheckSquare,
  CreditCard,
  FileText,
  Gavel,
} from "lucide-react";
import { BackgroundBlobs } from "./BackgroundBlobs";
import { FloatingCard } from "./FloatingCard";

const cards = [
  {
    color: "blue" as const,
    rotation: "rotate-[-12deg]",
    icon: CreditCard,
    label: "Billing",
    className: "right-[8%] top-[2%] z-20 sm:right-[12%] sm:top-[4%]",
    delay: 0.1,
  },
  {
    color: "orange" as const,
    rotation: "rotate-[-5deg]",
    icon: Gavel,
    label: "Matters",
    className: "left-[2%] top-[28%] z-30 sm:left-[8%] sm:top-[30%]",
    delay: 0.2,
  },
  {
    color: "dark" as const,
    rotation: "rotate-[10deg]",
    icon: CheckSquare,
    label: "Tasks",
    className: "left-[38%] top-[36%] z-25 sm:left-[42%] sm:top-[38%]",
    delay: 0.35,
  },
  {
    color: "plum" as const,
    rotation: "rotate-[5deg]",
    icon: FileText,
    label: "Documents",
    className: "right-[4%] top-[52%] z-15 sm:right-[10%] sm:top-[54%]",
    delay: 0.45,
  },
];

export function FloatingHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F5F6F8] px-6 py-16 dark:bg-[#12111A] sm:px-10 lg:px-16 lg:py-24">
      <BackgroundBlobs />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left: Typography */}
        <motion.div
          className="relative z-10 max-w-xl"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            <span className="text-[#8B9DC3] dark:text-[#7A8BB0]">
              A single platform to{" "}
            </span>
            <span className="text-[#2E2B5C] dark:text-[#E8E4F3]">manage</span>
            <span className="text-[#8B9DC3] dark:text-[#7A8BB0]">
              {" "}
              every part of your{" "}
            </span>
            <span className="text-[#2E2B5C] dark:text-[#E8E4F3]">
              legal work
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#5B6B9A] dark:text-[#9AA8C8] sm:text-lg sm:leading-8">
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </p>
        </motion.div>

        {/* Right: Floating pills */}
        <div className="relative z-10 hidden min-h-[420px] md:block lg:min-h-[480px]">
          <div className="relative mx-auto h-[420px] w-full max-w-[520px] lg:h-[480px]">
            {cards.map((card) => (
              <FloatingCard
                key={card.label}
                color={card.color}
                rotation={card.rotation}
                icon={card.icon}
                label={card.label}
                className={card.className}
                delay={card.delay}
              />
            ))}

            <FloatingCard
              variant="portal"
              color="lavender"
              rotation="rotate-[-3deg]"
              title="John Doe - Portal"
              description="Your client portal is ready. View your documents and pay invoices."
              avatarSrc="/avatar.svg"
              avatarAlt="John Doe profile"
              className="left-[4%] top-[62%] z-40 sm:left-[6%] sm:top-[64%]"
              delay={0.55}
            />
          </div>
        </div>

        {/* Mobile: simplified stacked cards */}
        <motion.div
          className="relative z-10 flex flex-col gap-3 md:hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {cards.slice(0, 3).map((card) => {
            const Icon = card.icon;
            const colorMap = {
              blue: "bg-[#3B5BDB] text-white",
              orange: "bg-[#F97316] text-white",
              dark: "bg-[#1E293B] text-white",
              plum: "bg-[#5C3D5E] text-white",
              lavender: "bg-[#E8E4F3] text-[#2E2B5C]",
            };
            return (
              <div
                key={card.label}
                className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 ${colorMap[card.color]}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
                <span className="text-sm font-semibold">{card.label}</span>
              </div>
            );
          })}
          <p className="text-sm text-[#5B6B9A] dark:text-[#9AA8C8]">
            + Documents & client portal on desktop view
          </p>
        </motion.div>
      </div>
    </section>
  );
}
