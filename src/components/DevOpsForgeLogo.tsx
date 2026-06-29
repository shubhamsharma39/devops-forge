"use client";

import Image from "next/image";
import Link from "next/link";

interface DevOpsForgeLogoProps {
  className?: string;
  showText?: boolean;
}

export default function DevOpsForgeLogo({ className = "w-12 h-12", showText = true }: DevOpsForgeLogoProps) {
  return (
    <Link href="/" className="flex items-center select-none group">
      <Image
        src="/logo.png"
        alt="DevOpsForge Logo"
        width={160}
        height={160}
        className={`${className} object-contain transition-transform duration-200 group-hover:scale-105`}
        priority
      />
    </Link>
  );
}
