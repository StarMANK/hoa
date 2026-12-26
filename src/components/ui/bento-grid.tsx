import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRightIcon } from "@radix-ui/react-icons"

import { cn } from "@/lib/utils.js"
import { Button } from "@/components/ui/button.js"



const BentoGrid = ({ children, className, ...props }: { children: ReactNode; className?: string } & ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[15rem] grid-cols-1 md:grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  meta,
  barClass,
  ...props
}: {
  name: string;
  className?: string;
  background: ReactNode;
  Icon: LucideIcon;
  description: string;
  href: string;
  cta: string;
  meta?: string;
  barClass?: string;
} & ComponentProps<"div">) => (
  <div
    className={cn(
      "group relative col-span-3 flex h-full w-full flex-col justify-start overflow-hidden rounded-xl",
      // light styles
      "bg-[#0b0f11] [box-shadow:0_0_0_1px_rgba(255,255,255,.08),0_12px_24px_rgba(0,0,0,.5)]",
      "transform-gpu [border:1px_solid_rgba(255,255,255,.1)]",
      className
    )}
    {...props}
  >
    <div className={cn("relative shrink-0", barClass ?? "h-[45%]")}>{background}</div>
    <div className="relative z-10 flex flex-1 flex-col justify-between gap-1 p-4 pt-2">
      <div className="pointer-events-none z-10 flex flex-1 flex-col gap-1 transition-all duration-300 motion-reduce:transition-none lg:group-focus-within:-translate-y-10 lg:group-hover:-translate-y-10">
        <Icon
          aria-hidden="true"
          className="h-12 w-12 origin-left transform-gpu text-white transition-all duration-300 ease-in-out group-focus-within:scale-75 group-hover:scale-75 motion-reduce:transition-none motion-reduce:group-focus-within:scale-100 motion-reduce:group-hover:scale-100"
        />
        <h3 className="text-xl font-semibold text-white">
          {name}
        </h3>
        <p className="max-w-lg text-white/60">{description}</p>
        {meta ? (
          <p className="mt-auto pt-4 font-mono text-[0.66rem] uppercase tracking-widest text-white/45">{meta}</p>
        ) : null}
      </div>

      <div
        className={cn(
          "pointer-events-none flex w-full translate-y-0 transform-gpu flex-row items-center transition-all duration-300 motion-reduce:transition-none lg:absolute lg:bottom-0 lg:left-0 lg:z-10 lg:translate-y-10 lg:p-4 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        )}
      >
        <Button
          variant="link"
          nativeButton={false}
          render={<a href={href} />}
          size="sm"
          className="pointer-events-auto p-0 text-white"
        >
          {cta}
          <ArrowRightIcon
            aria-hidden="true"
            className="ms-2 h-4 w-4 rtl:rotate-180"
          />
        </Button>
      </div>
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-focus-within:bg-white/5 group-hover:bg-white/5 motion-reduce:transition-none" />
  </div>
)

export { BentoCard, BentoGrid }
