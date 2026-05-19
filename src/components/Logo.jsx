import { useState } from "react";
import { GraduationCap } from "lucide-react";

export default function Logo({
  className = "h-10 w-10",
  imgClassName = "",
  showText = true,
  textClassName = "font-display text-lg font-bold tracking-tight sm:text-xl",
  alt = "Gradmaze IT Hub logo",
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex items-center gap-2">
        <span
          className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 ${className}`}
        >
          <GraduationCap className="h-5 w-5 text-white" />
        </span>
        {showText && (
          <span className={textClassName}>
            Gradmaze <span className="text-brand-400">IT Hub</span>
          </span>
        )}
      </div>
    );
  }

  // Full horizontal logo (icon + "gradmaze" text baked in)
  if (showText) {
    return (
      <img
        src="/logo.png"
        alt={alt}
        className={`h-10 w-auto object-contain ${imgClassName}`}
        onError={() => setHasError(true)}
      />
    );
  }

  // Icon-only mode: show just the left square/icon portion of the logo
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{ aspectRatio: "1 / 1" }}
    >
      <img
        src="/logo.png"
        alt={alt}
        className={`h-full w-auto max-w-none object-left object-contain ${imgClassName}`}
        style={{ transform: "scale(1.6)", transformOrigin: "left center" }}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
