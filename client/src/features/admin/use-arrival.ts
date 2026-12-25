import { useEffect, useRef, useState } from "react";

/** Long enough to see the car moving, then to see it stop. */
const DRIVE_MS = 1200;
const BRAKE_MS = 900;

export type Arrival = "driving" | "braking" | "arrived";

/** Paces the loading screen. A page that was ready from the start skips it. */
export function useArrival(ready: boolean): Arrival {
  const [phase, setPhase] = useState<Arrival>(() => (ready ? "arrived" : "driving"));
  const started = useRef(0);

  useEffect(() => {
    started.current ||= Date.now();
    if (!ready || phase === "arrived") return;

    // Nobody who asked for less motion should wait for an animation.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("arrived");
      return;
    }

    const driving = phase === "driving";
    const wait = driving ? Math.max(0, DRIVE_MS - (Date.now() - started.current)) : BRAKE_MS;
    const timer = setTimeout(() => setPhase(driving ? "braking" : "arrived"), wait);
    return () => clearTimeout(timer);
  }, [ready, phase]);

  return phase;
}
