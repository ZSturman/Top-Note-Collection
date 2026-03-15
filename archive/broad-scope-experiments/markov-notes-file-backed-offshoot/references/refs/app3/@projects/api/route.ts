import { ProjectT } from "@/types/data";

// app/noteCards/api/route.ts
export async function getData(): Promise<ProjectT[]> {
  const res = await fetch("http://localhost:8000/projects");
  const data = await res.json();
  return data;
}