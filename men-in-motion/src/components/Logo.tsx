import Link from "next/link";
import { asset } from "@/lib/utils";

export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Men in Motion, home" className="inline-flex shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/images/logo-light.png")} alt="Men in Motion" width={460} height={105} className={className} />
    </Link>
  );
}
