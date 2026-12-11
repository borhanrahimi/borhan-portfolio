import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * A link inside the site. Pages ("/", "/about") use Next's client navigation;
 * section anchors ("/#projects") are plain links, so the browser jumps to the
 * section, also when coming from another page (Next's Link doesn't reliably).
 */
export default function SiteLink({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  return href.includes("#") ? (
    <a href={href} {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}
