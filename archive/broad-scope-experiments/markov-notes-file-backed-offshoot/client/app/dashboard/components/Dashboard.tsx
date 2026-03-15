"use client";

import NoteCardDashboard from "../notecards/components/NoteCardDashboard";
import NoteBookDashboard from "../noteBooks/components/NoteBookDashboard";
import NoteDashboard from "../notes/components/NoteDashboard";
import ProjectDashboard from "../projects/components/ProjectDashboard";
import { useDashboard } from "../dashboardContext/dashboardContext";

const Dashboard = () => {
  const { dragging, dropping, setDragging } = useDashboard();

  return (
    <div className="flex flex-col h-full">
      <div className="relative w-full bg-transparent">
        {dragging.active && (
          <button
            onClick={() => setDragging({ active: false, dragging: null })}
            className="absolute top-0 right-0 text-white p-2 my-2 mx-4 bg-slate-700 rounded-md hover:bg-slate-800"
          >
            Cancel
          </button>
        )}
      </div>

      <div>
        <ul className="text-white flex flex-col p-5 text-sm">
          <li>
           Group items together for easy moveability 
          </li>
          <li>Add gradient styling to things.</li>
          <li>
            Database Subscriptions: When notecards in DB change send into to UI.
            *Look at ChatGPT: State Update on Database Change
          </li>
  
         <li>Delete NoteCard: Component *delete clicked* -&gt; dataManager.deleteNoteCard * -&gt; </li>
        </ul>
      </div>

      <NoteCardDashboard />
      <NoteDashboard />
      <NoteBookDashboard />
      <ProjectDashboard />
      <div className="text-white text-center">
        Project Development Blueprint (PDB)
      </div>
      <div className="flex flex-1"></div>
    </div>
  );
};

export default Dashboard;
