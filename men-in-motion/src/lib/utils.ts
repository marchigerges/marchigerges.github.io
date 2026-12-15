/** Prefix a /public asset path with the configured base path (next/image does not). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
