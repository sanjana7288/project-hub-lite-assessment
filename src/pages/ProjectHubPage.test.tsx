import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen , waitFor} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import ProjectHubPage from "./ProjectHubPage";
import * as projectService from "../services/projectService";

function renderPage() {
  return render(
    <BrowserRouter>
      <ProjectHubPage />
    </BrowserRouter>
  );
}

describe("ProjectHubPage", () => {
    vi.spyOn(projectService, "fetchProjects").mockResolvedValue([
  {
    id: "clips-editor",
    title: "Short-form Clips Editor",
    description: "Video editing pipeline",
    status: "active",
    owner: "Team Byte",
    updatedAt: "2026-04-01T09:10:00.000Z",
    tags: ["video"],
  },
]);
//   beforeEach(() => {
//     vi.useFakeTimers();
//   });
//   afterEach(() => {
//   vi.runOnlyPendingTimers();
//   vi.useRealTimers();
// });
 const user = userEvent.setup({
  advanceTimers: vi.advanceTimersByTime,
});
it("filters projects using debounced search", async () => {
  renderPage();

  const input = await screen.findByPlaceholderText(
    /search projects/i
  );

  await userEvent.type(input, "video");

  await waitFor(() => {
    expect(
      screen.getByText(/short-form clips editor/i)
    ).toBeInTheDocument();
  });
});
  it("renders loading state initially", () => {
    renderPage();

    expect(
      screen.getByText(/loading/i)
    ).toBeInTheDocument();
  });
it("shows empty state when no projects match", async () => {
  renderPage();

  const input = await screen.findByPlaceholderText(
    /search projects/i
  );

  await userEvent.type(input, "nonexistent");

  await waitFor(() => {
    expect(
      screen.getByText(/no matching projects/i)
    ).toBeInTheDocument();
  });
});
it("focuses search input when slash key is pressed", async () => {
  renderPage();

  const input = await screen.findByPlaceholderText(
    /search projects/i
  );

  await userEvent.keyboard("/");

  expect(input).toHaveFocus();
});
});