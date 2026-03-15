"use client";

import React, { useEffect, useState } from "react";
import { ProjectT } from "@/types/data";
import { getData } from "./api/route";

const Projects = () => {
  const [projects, setProjects] = useState<ProjectT[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await getData();
      setProjects(data);
    };

    fetchProjects();
  }, []);

  return (
    <div>
      <h1>Projects</h1>

      <div className="flex flex-row gap-1">
        {projects.map((project) => (
          <div key={project.id} className="bg-slate-200 text-black p-2 m-2 rounded-md">
            <h2>{project.noteCards[0]}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
