import { client } from "../sanity/client";
import { PROJECTS_QUERY } from "../sanity/queries";
import { SanityDocument } from "next-sanity";
import ProjectFilter from "../_components/ProjectFIlter";
import ProjectsContainer from "../_components/projects/ProjectsContainer";

const FILTERS = ["frontend", "backend", "full-stack", "workflows"] as const;
const options = { next: { revalidate: 30 } };

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const [resolvedParams, projects] = await Promise.all([
    searchParams,
    client.fetch<SanityDocument[]>(PROJECTS_QUERY, {}, options),
  ]);

  const rawFilter =
    typeof resolvedParams.filter === "string" ? resolvedParams.filter : "all";
  const currentFilter = (["all", ...FILTERS] as string[]).includes(rawFilter)
    ? rawFilter
    : "all";

  const counts: Record<string, number> = { all: projects.length };
  for (const filter of FILTERS) {
    counts[filter] = projects.filter(
      (project) => project.category === filter,
    ).length;
  }

  return (
    <div className="mt-6 pb-16 px-5">
      {/* Header Section */}

      <div className="border-border flex flex-col gap-0 border-b-2 pb-3">
        <p className="font-mono text-xs text-muted-foreground">01</p>
        <div className="flex flex-col gap-0">
          <h1 className="font-inter text-2xl font-semibold">Projects</h1>
          <span className="text-sm text-muted-foreground">
            {projects.length} {projects.length === 1 ? "entry" : "entries"} · filtered by {currentFilter}
          </span>
        </div>
      </div>

      {/* Filter */}
      <ProjectFilter counts={counts} />

      {/* container */}
      <ProjectsContainer projects={projects} filter={currentFilter} />
    </div>
  );
};

export default Page;
