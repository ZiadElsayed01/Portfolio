import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/features/home/components/hero";
import { HomeSections } from "@/features/home/components/home-sections";
import { loadExperience, loadProjects, loadSkills } from "@/lib/api/content";
import { pageMeta } from "@/lib/page-meta";
import { personSchema, websiteSchema } from "@/lib/seo";
import { defaultSettings, type SiteSettings } from "@/lib/site/settings";

export const Route = createFileRoute("/")({
  // The first match is the root route, which loaded the site content.
  head: ({ match, matches }) => {
    const site = (matches[0]?.loaderData as SiteSettings | undefined) ?? defaultSettings;
    return {
      meta: [
        ...pageMeta("home", match.context.getLocale()),
        ...[personSchema(site), websiteSchema(site)].map(
          (schema) => ({ "script:ld+json": schema }) as React.JSX.IntrinsicElements["meta"],
        ),
      ],
    };
  },
  loader: async () => {
    const [projects, skills, experience] = await Promise.all([
      loadProjects(),
      loadSkills(),
      loadExperience(),
    ]);
    return { projects, skills, experience };
  },
  component: HomePage,
});

function HomePage() {
  const { projects, skills, experience } = Route.useLoaderData();

  return (
    <>
      <Hero projectCount={projects.length} />
      <HomeSections projects={projects} skills={skills} experience={experience} />
    </>
  );
}
