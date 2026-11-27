import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function HeroButton({
  href,
  children,
  icon,
  variant,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  variant: "primary" | "secondary" | "ghost";
  external?: boolean;
}) {
  const classes = {
    primary: `
      bg-zinc-100
      text-zinc-950
      hover:bg-white
      hover:shadow-lg
      hover:shadow-white/5
    `,

    secondary: `
      border border-zinc-800
      bg-zinc-900/70
      text-zinc-200
      hover:border-zinc-700
      hover:bg-zinc-800
      hover:text-white
    `,

    ghost: `
      border border-zinc-800
      bg-transparent
      text-zinc-400
      hover:border-accent/40
      hover:bg-accent/5
      hover:text-zinc-100
    `,
  };

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`
        group
        inline-flex
        items-center
        gap-2
        rounded-full
        px-4
        py-2.5
        text-sm
        font-medium
        transition-all
        duration-200
        hover:-translate-y-0.5
        active:translate-y-0
        ${classes[variant]}
      `}
    >
      <span className="transition-transform duration-200 group-hover:scale-110">
        {icon}
      </span>

      <span>{children}</span>

      {external && (
        <ArrowUpRight
          aria-hidden="true"
          className="
            h-3.5 w-3.5
            -translate-x-1 translate-y-1
            opacity-0
            transition-all
            duration-200
            group-hover:translate-x-0
            group-hover:translate-y-0
            group-hover:opacity-60
          "
        />
      )}
    </Link>
  );
}