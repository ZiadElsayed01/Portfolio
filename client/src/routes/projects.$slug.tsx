import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Github, Lock } from "lucide-react";
import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectTitle, type Project } from "@/features/projects/data";
import { loadProject, loadProjects } from "@/lib/api/content";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ImagePreviewModal } from "@/features/shared/components/image-preview-modal";
import { Reveal } from "@/features/shared/components/reveal";
import { useI18n } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { localizePath } from "@/lib/i18n/url";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const [project, projects] = await Promise.all([loadProject(params.slug), loadProjects()]);
    if (!project) throw notFound();
    // The next three in list order, wrapping around, so every project is linked
    // from three others and none is reachable only through the list.
    const at = projects.findIndex((item) => item.slug === project.slug);
    const related = [...projects.slice(at + 1), ...projects.slice(0, Math.max(at, 0))]
      .filter((item) => item.slug !== project.slug)
      .slice(0, 3);
    return { project, related };
  },
  head: ({ loaderData, match }) => {
    const locale = match.context.getLocale();
    if (!loaderData) {
      return {
        meta: [
          { title: dictionaries[locale]["project.missing"] },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const displayTitle = getProjectTitle(project, locale);
    const description = project.description[locale] || project.description.en;
    const author = locale === "ar" ? "زياد السيد" : "Ziad El-Sayed";
    const image = project.banner ? absoluteUrl(project.banner) : undefined;
    return {
      meta: [
        { title: `${displayTitle} — ${author}` },
        { name: "description", content: description },
        { property: "og:title", content: `${displayTitle} — ${author}` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        ...(image ? [{ property: "og:image", content: image }] : []),
        {
          "script:ld+json": breadcrumbSchema([
            { name: author, path: localizePath("/", locale) },
            {
              name: dictionaries[locale]["nav.projects"],
              path: localizePath("/projects", locale),
            },
            { name: displayTitle, path: localizePath(`/projects/${project.slug}`, locale) },
          ]),
        },
        {
          "script:ld+json": {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: displayTitle,
            description,
            inLanguage: locale,
            keywords: project.technologies.join(", "),
            author: { "@type": "Person", name: author },
            ...(image ? { image } : {}),
          },
        },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetailsPage,
});

function ProjectNotFound() {
  const { t } = useI18n();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 section-padding text-center md:px-6">
      <h1 className="font-display text-3xl font-extrabold">404</h1>
      <p className="mt-2 text-muted-foreground">{t("project.missing")}</p>
      <Link to="/projects" className="mt-6 inline-block text-sm font-semibold text-primary">
        {t("common.back")}
      </Link>
    </div>
  );
}

function ScreenshotButton({
  src,
  alt,
  onOpen,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  onOpen: (src: string, alt: string) => void;
  className: string;
  eager?: boolean;
}) {
  const { t } = useI18n();

  return (
    <button
      type="button"
      onClick={() => onOpen(src, alt)}
      aria-label={`${t("a11y.openImage")}: ${alt}`}
      className={`group block cursor-pointer overflow-hidden border border-border ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        width={1280}
        height={720}
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </button>
  );
}

function ProjectDetailsPage() {
  const { project, related } = Route.useLoaderData() as {
    project: Project;
    related: Project[];
  };
  const { locale, t, tl } = useI18n();
  const displayTitle = getProjectTitle(project, locale);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState<{ src: string; alt: string } | null>(
    null,
  );

  const handleImageClick = (src: string, alt: string) => {
    setSelectedImage({ src, alt });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <article>
      <div className="relative border-b border-border">
        <div className="absolute inset-0" aria-hidden>
          {project.banner ? (
            <img
              src={project.banner}
              alt=""
              width={1280}
              height={720}
              className="size-full object-cover opacity-30"
            />
          ) : null}
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/65 to-background/60" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {t("common.back")}
          </Link>

          <h1 className="mt-6 text-4xl font-extrabold text-balance md:text-6xl">{displayTitle}</h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {tl(project.description)}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.demo ? (
              <Button asChild size="lg" className="rounded-full px-6">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  {t("common.demo")}
                  <ExternalLink className="size-4" />
                </a>
              </Button>
            ) : null}
            {project.dashboard ? (
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <a href={project.dashboard} target="_blank" rel="noreferrer">
                  {t("common.dashboard")}
                  <ExternalLink className="size-4" />
                </a>
              </Button>
            ) : null}
            {project.github ? (
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github className="size-4" />
                  {t("common.code")}
                </a>
              </Button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground">
                <Lock className="size-4" />
                {t("common.private")}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="section-padding space-y-6">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-10">
            {project.banner ? (
              <Reveal>
                <ScreenshotButton
                  src={project.banner}
                  alt={`${project.title} banner`}
                  onOpen={handleImageClick}
                  className="w-full rounded-[1.5rem]"
                  eager
                />
              </Reveal>
            ) : null}

            <Reveal delay={0.05}>
              <h2 className="font-display text-2xl font-bold">{t("common.overview")}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {tl(project.longDescription)}
              </p>
            </Reveal>
          </div>

          <aside className="space-y-6">
            <Reveal delay={0.05}>
              <div className="surface-panel p-6">
                <h2 className="font-display text-lg font-bold">{t("common.technologies")}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="rounded-full font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <dl className="mt-6 space-y-3 border-t border-border pt-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">{t("project.year")}</dt>
                    <dd className="font-semibold">{project.year}</dd>
                  </div>
                  {project.category ? (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">{t("project.category")}</dt>
                      <dd className="font-semibold">
                        <Badge variant="outline" className="rounded-full font-medium">
                          {t(`projects.category.${project.category}`)}
                        </Badge>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </Reveal>
          </aside>
        </div>

        <div className="mx-auto max-w-7xl px-4 md:px-6">
          {project.testingCredentials ? (
            <>
              <h2 className="font-display text-lg font-bold text-destructive underline">
                {t("common.testingCredentials")}
              </h2>
              <div className="surface-panel my-6 py-6 px-4 rounded-lg">
                <p className="whitespace-pre-line text-zinc-900 dark:text-zinc-100">
                  {tl(project.testingCredentials)}
                </p>
              </div>
            </>
          ) : null}
          {project.dashboardImages && project.dashboardImages.length > 0 ? (
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-bold mb-6">
                {t("project.dashboardShots")}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {project.dashboardImages.map((image, index) => (
                  <ScreenshotButton
                    key={`${image}-${index}`}
                    src={image}
                    alt={`${project.title} dashboard screenshot ${index + 1}`}
                    onOpen={handleImageClick}
                    className="h-75 rounded-xl"
                  />
                ))}
              </div>
            </Reveal>
          ) : project.privateDashboard ? (
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-bold mb-6">
                {t("project.dashboardShots")}
              </h2>
              <div className="surface-panel flex flex-col items-start gap-4 rounded-2xl border border-dashed border-border p-6 sm:flex-row sm:items-center">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                  <Lock className="size-5" aria-hidden />
                </span>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold">
                    {t("project.privateDashboardTitle")}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("project.privateDashboardNotice")}
                  </p>
                </div>
              </div>
            </Reveal>
          ) : null}

          {project.websiteImages && project.websiteImages.length > 0 ? (
            <Reveal delay={0.15}>
              <h2 className="font-display text-2xl font-bold mt-8">{t("project.websiteShots")}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {project.websiteImages.map((image, index) => (
                  <ScreenshotButton
                    key={`${image}-${index}`}
                    src={image}
                    alt={`${project.title} website screenshot ${index + 1}`}
                    onOpen={handleImageClick}
                    className="h-75 rounded-xl"
                  />
                ))}
              </div>
            </Reveal>
          ) : null}
        </div>

        {related.length > 0 ? (
          <div className="mx-auto w-full max-w-7xl px-4 pt-8 md:px-6">
            <h2 className="font-display text-2xl font-bold">{t("project.more")}</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ProjectCard key={item.slug} project={item} index={index} />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {selectedImage && (
        <ImagePreviewModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          imageSrc={selectedImage.src}
          imageAlt={selectedImage.alt}
        />
      )}
    </article>
  );
}
