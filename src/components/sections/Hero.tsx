import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import {
  FileText,
  MapPin,
  Terminal,
} from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { HeroButton } from "../ui/Button";

export function Hero() {
  return (
    <section
      id="home"
      className="
        mx-auto flex min-h-screen w-full max-w-6xl
        flex-col justify-center
        px-6 pb-24 pt-32
        lg:px-8
      "
    >
      <div className="max-w-4xl">
        {/* Availability */}
        <FadeIn y={10}>
          <div className="mb-8 flex items-center gap-3">
            <Terminal
              aria-hidden="true"
              className="h-4 w-4 text-accent"
            />

            <Badge typing speed={100}>
              Available for Engineering Opportunities
            </Badge>
          </div>
        </FadeIn>

        {/* Name */}
        <FadeIn delay={0.1} y={12}>
          <h1
            className="
              font-display
              text-6xl
              leading-[0.9]
              tracking-[-0.035em]
              text-zinc-100
              sm:text-7xl
              md:text-8xl
              lg:text-[7rem]
            "
          >
            Adithyan Valloor
          </h1>
        </FadeIn>

        {/* Role */}
        <FadeIn delay={0.2} y={10}>
          <div className="mt-8 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-accent"
            />

            <h2
              className="
                font-mono
                text-xs
                font-semibold
                tracking-[0.08em]
                text-zinc-200
                md:text-base
              "
            >
              Backend-focused{" "}
              <span className="text-accent">
                Full-Stack Engineer
              </span>
            </h2>
          </div>
        </FadeIn>

        {/* Description */}
        <FadeIn delay={0.3} y={10}>
          <p
            className="
              mt-6
              max-w-2xl
              text-base
              leading-7
              tracking-[-0.005em]
              text-zinc-500
              md:text-lg
              md:leading-8
            "
          >
            I build reliable web systems with a focus on
            backend architecture, infrastructure, and the
            systems that power applications beneath the surface.
          </p>
        </FadeIn>

        {/* Location */}
        <FadeIn delay={0.35} y={8}>
          <div
            className="
              mt-7
              flex flex-wrap
              items-center
              gap-x-5
              gap-y-2
              font-mono
              text-[10px]
              font-medium
              uppercase
              tracking-[0.14em]
              text-zinc-500
              md:text-[11px]
            "
          >
            <span className="flex items-center gap-2">
              <MapPin
                aria-hidden="true"
                className="h-3.5 w-3.5 text-accent"
              />
              <span>Idukki, Kerala, India</span>
            </span>

            <span
              aria-hidden="true"
              className="text-zinc-700"
            >
              /
            </span>

            <span>Remote · Worldwide</span>
          </div>
        </FadeIn>

        {/* Actions */}
        <FadeIn
          delay={0.45}
          y={10}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <HeroButton
            href="https://github.com/AdithyanValloor"
            external
            variant="primary"
            icon={<Icons.Github className="h-4 w-4" />}
          >
            GitHub
          </HeroButton>

          <HeroButton
            href="https://www.linkedin.com/in/adithyanvalloor/"
            external
            variant="secondary"
            icon={<Icons.Linkedin className="h-4 w-4" />}
          >
            LinkedIn
          </HeroButton>

          <HeroButton
            href="/resume.pdf"
            variant="ghost"
            external
            icon={<FileText className="h-4 w-4" />}
          >
            Resume
          </HeroButton>
        </FadeIn>
      </div>
    </section>
  );
}
