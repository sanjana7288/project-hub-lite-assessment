import { useSearchParams } from "react-router-dom";

export function useUrlState() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const status = searchParams.get("status") || "all";
  const selected = searchParams.get("selected") || "";

  const tags = searchParams.getAll("tag");

  function updateParams(params: {
    q?: string;
    status?: string;
    tags?: string[];
    selected?: string;
  }) {
    const nextParams = new URLSearchParams(searchParams);

    if (params.q !== undefined) {
      params.q
        ? nextParams.set("q", params.q)
        : nextParams.delete("q");
    }

    if (params.status !== undefined) {
      params.status !== "all"
        ? nextParams.set("status", params.status)
        : nextParams.delete("status");
    }

    if (params.selected !== undefined) {
      params.selected
        ? nextParams.set("selected", params.selected)
        : nextParams.delete("selected");
    }

    if (params.tags !== undefined) {
      nextParams.delete("tag");

      params.tags.forEach((tag) => {
        nextParams.append("tag", tag);
      });
    }

    setSearchParams(nextParams, { replace: true });
  }

  return {
    query,
    status,
    tags,
    selected,
    updateParams,
  };
}