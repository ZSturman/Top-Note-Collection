"use client"
import CreateProject from "./components/NewProject";
import { ProjectType } from "./types/projectType";

export default async function ProjectsPage() {

  
  return (
    <div>
      <h1>ProjectsPage</h1>

      <CreateProject />

    </div>
  );
}
