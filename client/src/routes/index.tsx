import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/features/home/components/hero";
import { HomeSections } from "@/features/home/components/home-sections";
import { loadExperience, loadProjects, loadSkills } from "@/lib/api/content";
import { pageMeta } from "@/lib/page-meta";
import { personSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: ({ match }) => ({
    meta: [
      ...pageMeta("home", match.context.getLocale()),
      { "script:ld+json": personSchema() } as React.JSX.IntrinsicElements["meta"],
    ],
  }),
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
