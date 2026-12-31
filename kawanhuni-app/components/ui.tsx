import { cn } from "@/lib/utils";

/** Status chip — semantic colors only per design system. */
export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning" | "error";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-light-surface-container-low text-light-on-surface-variant",
    accent: "bg-accent-container text-on-accent-container",
    success: "bg-success-container text-on-success-container",
    warning: "bg-warning-container text-on-warning-container",
    error: "bg-error-container text-on-error-container",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-gutter-sm py-0.5 font-label text-label-sm",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Primary button — light-primary per designs; never accent-on-white text. */
export function ButtonPrimary({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isAnchor = "href" in props;
  const cls = cn(
    "inline-flex items-center justify-center gap-gutter-xs rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary transition-colors state-change:duration-150",
    className
  );
  if (isAnchor) {
    const { href, ...rest } = props as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-gutter-xs", center && "items-center text-center")}>
      {eyebrow && (
        <span className="font-label text-label-md uppercase tracking-wide text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="font-headline text-headline-lg text-light-primary">{title}</h2>
      {description && (
        <p className="max-w-2xl font-body text-body-lg text-light-on-surface-variant">{description}</p>
      )}
    </div>
  );
}
