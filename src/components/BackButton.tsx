"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors mb-6"
    >
      <ArrowLeft size={16} />
      {label}
    </Link>
  );
}
