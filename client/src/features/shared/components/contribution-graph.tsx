import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { GITHUB_PROFILE_URL, type ContributionDay, type Contributions } from "@/lib/github";
import { useI18n } from "@/lib/i18n";

const SHADES = ["bg-muted", "bg-primary/30", "bg-primary/55", "bg-primary/75", "bg-primary"];

async function getContributions(): Promise<Contributions> {
  const response = await fetch("/contributions.json");
  if (!response.ok) throw new Error("Could not read the contributions");
  return response.json() as Promise<Contributions>;
}

/** The first week of each month, and the column it stands in (from 1). */
function monthStarts(days: ContributionDay[], format: Intl.DateTimeFormat) {
  const months: { column: number; name: string }[] = [];
  let previous = "";
  for (let index = 0; index < days.length; index += 7) {
    const { date } = days[index]!;
    const month = date.slice(0, 7);
    if (month === previous) continue;
    previous = month;
    months.push({ column: index / 7 + 1, name: format.format(new Date(date)) });
  }
  // A month with barely a week showing would run into the next one's name.
  return months.filter((month, i) => (months[i + 1]?.column ?? Infinity) - month.column > 2);
}

export function ContributionGraph() {
  const { t, locale } = useI18n();
  const { data, isPending } = useQuery({
    queryKey: ["contributions"],
    queryFn: getContributions,
    staleTime: 5 * 60 * 1000,
  });

  // On a narrow screen the year scrolls; start at today's end of it.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  const language = locale === "ar" ? "ar-EG" : "en-US";
  const monthName = new Intl.DateTimeFormat(language, { month: "short", timeZone: "UTC" });
  const fullDate = new Intl.DateTimeFormat(language, { dateStyle: "medium", timeZone: "UTC" });
  const number = new Intl.NumberFormat(language);

  return (
    <div className="rounded-3xl border border-border bg-card p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span className="size-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
          {t("github.live")}
        </a>
        {data ? (
          <p className="text-sm text-muted-foreground">
            <span className="font-display text-lg font-bold text-foreground">
              {number.format(data.total)}
            </span>{" "}
            {t("github.total")}
          </p>
        ) : null}
      </div>

      <div className="rounded-2xl border border-border bg-background p-3 sm:p-4">
        {data ? (
          <>
            {/* Time runs left to right in both languages, as on GitHub. */}
            <div ref={scroller} dir="ltr" className="overflow-x-auto pb-1">
              <div className="min-w-160">
                <div
                  aria-hidden
                  className="mb-1.5 grid h-4 grid-cols-[repeat(var(--weeks),minmax(0,1fr))] gap-0.5 text-xs text-muted-foreground"
                  style={{ "--weeks": Math.ceil(data.days.length / 7) } as React.CSSProperties}
                >
                  {monthStarts(data.days, monthName).map((month) => (
                    <span
                      key={month.column}
                      className="row-start-1 whitespace-nowrap"
                      style={{ gridColumnStart: month.column }}
                    >
                      {month.name}
                    </span>
                  ))}
                </div>
                <div
                  role="img"
                  aria-label={`${t("github.alt")}: ${number.format(data.total)} ${t("github.total")}`}
                  className="grid grid-flow-col grid-cols-[repeat(var(--weeks),minmax(0,1fr))] grid-rows-7 gap-0.5"
                  style={{ "--weeks": Math.ceil(data.days.length / 7) } as React.CSSProperties}
                >
                  {data.days.map((day) => (
                    <span
                      key={day.date}
                      title={`${fullDate.format(new Date(day.date))}: ${number.format(day.count)}`}
                      className={`aspect-square rounded-xs ${SHADES[day.level] ?? SHADES[0]}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              aria-hidden
              className="mt-3 flex items-center justify-end gap-1 text-xs text-muted-foreground"
            >
              <span className="me-1">{t("github.less")}</span>
              {SHADES.map((shade) => (
                <span key={shade} className={`size-2.5 rounded-xs ${shade}`} />
              ))}
              <span className="ms-1">{t("github.more")}</span>
            </div>
          </>
        ) : isPending ? (
          <Skeleton className="h-36 w-full" />
        ) : (
          <p className="py-10 text-center text-sm text-muted-foreground">
            {t("github.failed")}{" "}
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              {t("github.profile")}
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
