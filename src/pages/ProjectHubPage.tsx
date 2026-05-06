import { useEffect, useMemo, useRef, useState} from "react";
import { fetchProjects } from "../services/projectService";
import { Project, ProjectFilters } from "../types";
import { useDebounce } from "../hooks/useDebounce";
import { useUrlState } from "../hooks/useUrlState";
import { filterProjects } from "../utils/filterProjects";
import ProjectCard from "../components/project/ProjectCard";
import ProjectDetail from "../components/details/ProjectDetail";


export default function ProjectHubPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    query,
    status,
    tags,
    selected,
    updateParams,
  } = useUrlState();

  const debouncedQuery = useDebounce(query, 300);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchProjects();

        setProjects(data);
      } catch (err) {
        setError("Unable to load projects");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);
useEffect(() => {
  function handleKeyDown(event: KeyboardEvent) {
    // Focus search with "/"
    if (
      event.key === "/" &&
      document.activeElement?.tagName !== "INPUT"
    ) {
      event.preventDefault();
      searchInputRef.current?.focus();
    }

    // Close detail with Escape
    if (event.key === "Escape" && selected) {
      updateParams({
        selected: "",
      });
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
  };
}, [selected, updateParams]);
  const filters: ProjectFilters = {
    query: debouncedQuery,
    status: status as ProjectFilters["status"],
    tags,
  };

  const filteredProjects = useMemo(() => {
    return filterProjects(projects, filters);
  }, [projects, filters]);

  const allTags = Array.from(
  new Set(projects.flatMap((project) => project.tags))
);
const selectedProject = projects.find(
  (project) => project.id === selected
);
  return (
    
 <div className="min-h-screen bg-slate-100 p-6 text-slate-900">
  <div className="mx-auto max-w-7xl space-y-6">
      <div className="mb-6 flex items-center justify-between">
       <div>
  <p className="text-sm font-medium uppercase tracking-widest text-indigo-600">
    Workspace
  </p>

  <h1 className="text-4xl font-black tracking-tight">
    Project Atlas
  </h1>
</div>

        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
          }}
         className="
rounded-xl border border-slate-300
bg-white px-4 py-2
font-medium shadow-sm
transition hover:-translate-y-0.5
hover:shadow-md
"
        >
          Copy Link
        </button>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium">
            Search
          </label>

          <input
          ref={searchInputRef}
            value={query}
            onChange={(e) =>
              updateParams({
                q: e.target.value,
              })
            }
            placeholder="Search projects..."
            className="
w-full rounded-xl border border-slate-300
bg-white px-4 py-3
shadow-sm outline-none
transition
focus:border-indigo-500
focus:ring-2 focus:ring-indigo-200
"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              updateParams({
                status: e.target.value,
              })
            }
            className="w-full rounded border p-2"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Tags
          </label>

          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => {
              const isActive = tags.includes(tag);

              return (
                <button
                  key={tag}
                  onClick={() => {
                    const updatedTags = isActive
                      ? tags.filter((t) => t !== tag)
                      : [...tags, tag];

                    updateParams({
                      tags: updatedTags,
                    });
                  }}
                  className={`
                    rounded-full border px-3 py-1 text-sm
                    ${
                      isActive
                        ? "border-blue-500 bg-blue-100"
                        : "bg-white"
                    }
                  `}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

     {loading && (
  <div className="space-y-4">
    <p className="sr-only">Loading projects...</p>
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="animate-pulse rounded-lg border bg-white p-4"
      >
        <div className="mb-3 h-5 w-1/3 rounded bg-gray-200" />
        <div className="h-4 w-2/3 rounded bg-gray-100" />
      </div>
    ))}
  </div>
)}

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-[1fr_400px]">
          <div className="space-y-4">
            {filteredProjects.length === 0 ? (
               <div className="rounded-lg border bg-white p-10 text-center">
    <h2 className="text-lg font-semibold">
      No matching projects
    </h2>

    <p className="mt-2 text-sm text-gray-500">
      Try adjusting your search or filters.
    </p>

    <button
      onClick={() =>
        updateParams({
          q: "",
          status: "all",
          tags: [],
        })
      }
      className="mt-4 rounded border px-4 py-2 hover:bg-gray-100"
    >
      Clear filters
    </button>
  </div>
            ) : (
              filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isSelected={
                    selectedProject?.id === project.id
                  }
                  onSelect={(projectId) =>
                    updateParams({
                      selected: projectId,
                    })
                  }
                />
              ))
            )}
          </div>

          <div className="sticky top-6 h-fit">
            <ProjectDetail
              project={selectedProject}
              onClose={() =>
                updateParams({
                  selected: "",
                })
              }
            />
          </div>
        </div>
      )}
    </div>
  </div>
);
  
}