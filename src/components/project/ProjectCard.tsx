import { Project } from "../../types";
import { Card, Text } from "../../ui-stub";

interface Props {
  project: Project;
  isSelected: boolean;
  onSelect: (projectId: string) => void;
}

export default function ProjectCard({
  project,
  isSelected,
  onSelect,
}: Props) {
  return (
    <Card
      onClick={() => onSelect(project.id)}
    //   className={`
    //     w-full rounded-lg border p-4 text-left transition
    //     hover:border-blue-400
    //     focus:outline-none focus:ring-2 focus:ring-blue-500
    //     ${isSelected ? "border-blue-500 bg-blue-50" : ""}
    //   `}
    className={`
w-full rounded-2xl border border-slate-200
bg-white p-5 text-left
shadow-sm transition-all duration-200
hover:-translate-y-1 hover:shadow-lg
focus:outline-none focus:ring-2 focus:ring-indigo-400
${
  isSelected
    ? "border-indigo-500 ring-2 ring-indigo-100"
    : ""
}
`}
      aria-pressed={isSelected}
    >
      <div className="flex items-start justify-between">
        <div>
          <Text className="text-lg font-semibold">
            {project.title}
          </Text>

          <p className="mt-1 text-sm text-gray-600">
            {project.description}
          </p>
        </div>

      <span
  className={`
  inline-flex items-center gap-2
  rounded-full px-3 py-1 text-xs font-semibold capitalize
  ${
    project.status === "active"
      ? "bg-emerald-100 text-emerald-700"
      : project.status === "paused"
      ? "bg-amber-100 text-amber-700"
      : "bg-slate-200 text-slate-700"
  }
`}
>
  <span className="h-2 w-2 rounded-full bg-current" />
  {project.status}
</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-gray-100 px-2 py-1 text-xs"
          >
            #{tag}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Owned by {project.owner}
      </p>
    </Card>
  );
}