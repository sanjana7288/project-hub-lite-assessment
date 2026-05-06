import { useEffect, useRef } from "react";
import { Project } from "../../types";

interface Props {
  project?: Project;
  onClose: () => void;
}

export default function ProjectDetail({
  project,
  onClose,
}: Props) {
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      detailRef.current?.focus();
    }
  }, [project]);

  if (!project) {
    return (
      <div className="rounded-lg border p-6 text-gray-500">
        Select a project to view details.
      </div>
    );
  }

  return (
    <div
      ref={detailRef}
      tabIndex={-1}
      className="rounded-lg border bg-white p-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {project.title}
          </h2>

          <p className="mt-2 text-gray-600">
            {project.description}
          </p>
        </div>

        <button
          onClick={onClose}
          className="rounded border px-3 py-1 text-sm hover:bg-gray-100"
        >
          Close
        </button>
      </div>

      <div className="space-y-3 text-sm">
        <p>
          <strong>Status:</strong> {project.status}
        </p>

        <p>
          <strong>Owner:</strong> {project.owner}
        </p>

        <p>
          <strong>Updated:</strong>{" "}
          {new Date(project.updatedAt).toLocaleDateString()}
        </p>

        <div>
          <strong>Tags:</strong>

          <div className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-gray-100 px-2 py-1 text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}