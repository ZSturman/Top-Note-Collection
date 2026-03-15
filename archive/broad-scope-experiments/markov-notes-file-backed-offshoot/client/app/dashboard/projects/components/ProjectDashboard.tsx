"use client";

import { useState } from "react";
import ProjectList from "./ProjectList";
//import { ProjectListProvider } from "../context/ProjectListContext";

const ProjectDashboard = () => {
  const [viewAll, setViewAll] = useState(false);

  return (
    <div className="w-screen bg-slate-500 p-1">
        <ProjectList />
{/*       <ProjectListProvider>
      <ProjectList />
      </ProjectListProvider> */}
    </div>
  );
};

export default ProjectDashboard;
