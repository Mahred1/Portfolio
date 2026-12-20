import { SanityDocument } from "next-sanity";
import ProjectCard from "./ProjectCard";

type Props = {
  projects: SanityDocument[];
  filter: string;
};

const ProjectsContainer = ({ projects, filter }: Props) => {
  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  if (visible.length === 0) {
    return (
      <p className="mt-8 text-sm text-muted-foreground">
        No projects in this category yet.
      </p>
    );
  }

  return (
    <ul className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(310px,1fr))] gap-5">
      {visible.map((project) => {
        return (
          <li key={project._id}>
            <ProjectCard slug={project.slug.current} stack={project["stack"]} liveLink={project.liveLink} repoLink={project.repoLink} title={project.title} description={project.description} category={project.category} />
          </li>
        );
      })}
    </ul>
  );
};

export default ProjectsContainer;
