import { cn } from "@/lib/utils";

/** Where the two wheels sit, left to right, in the drawing's own units. */
const WHEELS = [72, 160];

/**
 * The dashboard's loading screen: a car on a moving road, which brakes hard
 * once the page is ready.
 */
export function CarLoader({ label, braking = false }: { label: string; braking?: boolean }) {
  return (
    <div
      role="status"
      dir="ltr"
      className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-6"
    >
      {/* Held back a moment, so a check that answers at once doesn't flash the car. */}
      <svg
        viewBox="0 0 240 110"
        aria-hidden
        className="w-full max-w-80 overflow-visible animate-[loader-in_0.3s_ease-out_0.1s_both]"
      >
        <path
          d="M4 90H236"
          className="stroke-foreground/25"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M4 100H236"
          className={cn(
            "stroke-foreground/30",
            !braking && "animate-[road-run_0.45s_linear_infinite]",
          )}
          strokeWidth="2"
          strokeDasharray="18 22"
        />

        {/* Wind while driving, rubber on the road while stopping. */}
        {braking ? (
          <g className="stroke-foreground/70" strokeWidth="3" strokeLinecap="round">
            {WHEELS.map((x) => (
              <path
                key={x}
                d={`M${x - 34} 89H${x}`}
                pathLength="1"
                strokeDasharray="1"
                className="animate-[skid_0.25s_ease-out_both]"
              />
            ))}
            {[0, 1, 2].map((puff) => (
              <circle
                key={puff}
                cx={60 - puff * 12}
                cy={84 - puff * 3}
                r={4 + puff}
                style={{ animationDelay: `${0.08 + puff * 0.07}s` }}
                className="origin-center fill-muted-foreground/40 stroke-none opacity-0 transform-fill animate-[puff_0.6s_ease-out_both]"
              />
            ))}
          </g>
        ) : (
          <g className="stroke-foreground/35" strokeWidth="2" strokeLinecap="round">
            {[46, 58, 70].map((y, index) => (
              <path
                key={y}
                d={`M${12 + index * 6} ${y}h22`}
                style={{ animationDelay: `${index * 0.12}s` }}
                className="animate-[wind_0.5s_linear_infinite]"
              />
            ))}
          </g>
        )}

        <g
          className={cn(
            "origin-[116px_84px]",
            braking && "animate-[brake_0.75s_cubic-bezier(0.2,0.8,0.3,1)_both]",
          )}
        >
          <g className={cn(!braking && "animate-[ride_0.3s_ease-in-out_infinite_alternate]")}>
            {/* Body */}
            <path
              d="M44 74V62q0-7 8-8l22-4 20-18q4-4 11-4h32q8 0 13 6l15 17 24 5q8 2 8 11v7q0 4-4 4h-17a16 16 0 0 0-32 0H88a16 16 0 0 0-32 0h-8q-4 0-4-4Z"
              className="fill-primary"
            />
            {/* Windows */}
            <path d="M83 50l17-15q2-2 6-2h16v17Z" className="fill-background" />
            <path d="M128 33h9q5 0 8 4l11 13h-28Z" className="fill-background" />
            <path d="M126 55h9" className="stroke-primary-foreground/70" strokeWidth="2.5" />
            {/* Lamps */}
            <rect x="185" y="62" width="7" height="6" rx="2" className="fill-ember-soft" />
            <rect
              x="44"
              y="60"
              width="6"
              height="8"
              rx="2"
              className={braking ? "fill-destructive" : "fill-primary-foreground/60"}
            />
            {braking ? (
              <circle cx="45" cy="64" r="11" className="fill-destructive/30 animate-pulse" />
            ) : null}
          </g>

          {WHEELS.map((x) => (
            <g
              key={x}
              className={cn(
                "origin-center transform-fill",
                !braking && "animate-[spin_0.45s_linear_infinite]",
              )}
            >
              <circle cx={x} cy="77" r="13" className="fill-foreground" />
              <circle cx={x} cy="77" r="6" className="fill-background" />
              <path
                d={`M${x} 71v12M${x - 6} 77h12`}
                className="stroke-foreground"
                strokeWidth="2"
              />
            </g>
          ))}
        </g>
      </svg>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
