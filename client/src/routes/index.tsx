import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/features/home/components/hero";
import { HomeSections } from "@/features/home/components/home-sections";
import { loadExperience, loadProjects, loadSkills } from "@/lib/api/content";
import { personSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ziad El-Sayed — Frontend Developer Portfolio" },
      {
        name: "description",
        content:
          "Frontend developer specialising in React, Next.js and TypeScript. Explore projects, experience and skills.",
      },
      { property: "og:title", content: "Ziad El-Sayed — Frontend Developer Portfolio" },
      {
        property: "og:description",
        content: "React and Next.js developer building responsive, scalable web applications.",
      },
      { "script:ld+json": personSchema() },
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
