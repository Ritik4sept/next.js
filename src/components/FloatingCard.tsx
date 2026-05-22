"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

export type CardColor = "blue" | "orange" | "dark" | "plum" | "lavender";

const colorStyles: Record<CardColor, string> = {
  blue: "bg-[#3B5BDB] text-white shadow-[0_8px_24px_rgba(59,91,219,0.35)]",
  orange:
    "bg-[#F97316] text-white shadow-[0_8px_24px_rgba(249,115,22,0.35)]",
  dark: "bg-[#1E293B] text-white shadow-[0_8px_24px_rgba(30,41,59,0.35)]",
  plum: "bg-[#5C3D5E] text-white shadow-[0_8px_24px_rgba(92,61,94,0.35)]",
  lavender:
    "bg-[#E8E4F3] text-[#2E2B5C] shadow-[0_8px_24px_rgba(46,43,92,0.12)] dark:bg-[#3D3A5C] dark:text-[#E8E4F3]",
};

type BaseFloatingCardProps = {
  color: CardColor;
  rotation: string;
  className?: string;
  delay?: number;
};

type DefaultVariantProps = BaseFloatingCardProps & {
  variant?: "default";
  icon: LucideIcon;
  label: string;
};

type PortalVariantProps = BaseFloatingCardProps & {
  variant: "portal";
  title: string;
  description: string;
  avatarSrc: string;
  avatarAlt: string;
};

export type FloatingCardProps = DefaultVariantProps | PortalVariantProps;

function isPortalVariant(
  props: FloatingCardProps
): props is PortalVariantProps {
  return props.variant === "portal";
}

export function FloatingCard(props: FloatingCardProps) {
  const { color, rotation, className = "", delay = 0 } = props;
  const colorClass = colorStyles[color];

  return (
    <motion.div
      className={`absolute ${rotation} ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.04, zIndex: 50 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`
          flex items-center gap-3 rounded-full px-5 py-3
          ${isPortalVariant(props) ? "min-w-[280px] max-w-[340px] gap-4 px-5 py-4 sm:min-w-[320px]" : "whitespace-nowrap"}
          ${colorClass}
        `}
      >
        {isPortalVariant(props) ? (
          <PortalContent {...props} />
        ) : (
          <DefaultContent icon={props.icon} label={props.label} />
        )}
      </motion.div>
    </motion.div>
  );
}

function DefaultContent({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <>
      <Icon className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
      <span className="text-sm font-semibold tracking-tight sm:text-base">
        {label}
      </span>
    </>
  );
}

function PortalContent({
  avatarSrc,
  avatarAlt,
  title,
  description,
}: {
  avatarSrc: string;
  avatarAlt: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white/60 dark:ring-white/20">
        <Image
          src={avatarSrc}
          alt={avatarAlt}
          fill
          className="object-cover"
          sizes="44px"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-tight sm:text-base">{title}</p>
        <p className="mt-0.5 text-xs leading-snug opacity-80 sm:text-[13px]">
          {description}
        </p>
      </div>
    </>
  );
}

/** Slot-friendly wrapper for custom portal layouts */
export function FloatingCardSlot({
  color,
  rotation,
  className = "",
  delay = 0,
  children,
}: BaseFloatingCardProps & { children: ReactNode }) {
  const colorClass = colorStyles[color];

  return (
    <motion.div
      className={`absolute ${rotation} ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.04, zIndex: 50 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`rounded-full px-5 py-4 ${colorClass}`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
