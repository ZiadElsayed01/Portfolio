import { createFileRoute } from "@tanstack/react-router";

import { GITHUB_USER, parseContributions } from "@/lib/github";

// The browser can't read github.com from another site, so the server does.
export const Route = createFileRoute("/contributions.json")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const response = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
            headers: { "x-requested-with": "XMLHttpRequest" },
            signal: AbortSignal.timeout(8000),
          });
          if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

          const contributions = parseContributions(await response.text());
          // An empty calendar means GitHub changed its page, not a quiet year.
          if (!contributions.days.length) throw new Error("No days in GitHub's calendar");

          return Response.json(contributions, {
            headers: {
              // New work shows within the hour, without asking GitHub on every visit.
              "cache-control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
            },
          });
        } catch (error) {
          console.error(error);
          return Response.json(
            { error: "Could not read the contributions" },
            { status: 502, headers: { "cache-control": "no-store" } },
          );
        }
      },
    },
  },
});
