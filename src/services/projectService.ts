import projectsData from "../data/projects.json";
import { Project } from "../types";

let requestCounter = 0;

export async function fetchProjects(
  delay = 600,
  shouldFail = false
): Promise<Project[]> {
  const requestId = ++requestCounter;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Ignore stale requests
      if (requestId !== requestCounter) {
        return;
      }

      if (shouldFail) {
        reject(new Error("Failed to load projects"));
        return;
      }

      resolve(projectsData as Project[]);
    }, delay);
  });
}