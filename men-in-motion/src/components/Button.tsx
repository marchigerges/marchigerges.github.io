import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "text";

const styles: Record<Variant, string> = {
  primary:
    "bg-lime text-ink hover:bg-lime-2 px-6 py-4 sm:px-7",
  secondary:
    "border border-line-2 text-bone hover:border-bone px-6 py-4 sm:px-7",
  text: "text-bone underline-offset-[6px] decoration-line-2 hover:decoration-lime underline py-1",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  icon = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const cls = cn(
    "group inline-flex items-center justify-center gap-3 font-display text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors duration-200 rounded-[2px]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <Icon aria-hidden className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
      )}
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
