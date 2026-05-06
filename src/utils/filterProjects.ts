import { Project, ProjectFilters } from "../types";

export function filterProjects(
  projects: Project[],
  filters: ProjectFilters
) {
  return projects.filter((project) => {
    const matchesQuery =
      project.title
        .toLowerCase()
        .includes(filters.query.toLowerCase()) ||
      project.description
        .toLowerCase()
        .includes(filters.query.toLowerCase());

    const matchesStatus =
      filters.status === "all" ||
      project.status === filters.status;

    const matchesTags =
      filters.tags.length === 0 ||
      filters.tags.every((tag) =>
        project.tags.includes(tag)
      );

    return matchesQuery && matchesStatus && matchesTags;
  });
}