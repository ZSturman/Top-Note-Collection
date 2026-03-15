import Notebooks from "./@noteBooks/pages";
import NoteCardQueue from "./@noteCards/components/NoteCardQueue";
import Notes from "./@notes/pages";
import Projects from "./@projects/page";

/* 

server side rendering
1. Fetch first 10 note cards based on the date removed from the queue

client side rendering
2. Filter for the first 3 note cards based on the date removed from the queue

for each notecard component have:
- skip
- edit
- move
- more info

Have a state that manages the skips, moves and edits that do a batch update to the server when it needs to. 

Edit: Opens the EditNoteCardDetails page which is similar to the:
MoreInfo: Opens the ViewNoteCardDetails Page

Both Edit and View Details page have an intercepting route that is the Modal.

Move: opens up a list of notes to move the NoteCard to. When clicking on a Note you can decide were in the Note to place it. 

*/

const Home = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-between  bg-slate-900 text-slate-100 text-center items-center">
      <div className="flex flex-col justify-start w-full">
        <div className=" bg-slate-500 h-[100px]">Header Area</div>

        <div className="bg-slate-600">
          <NoteCardQueue />
        </div>

        <div className="bg-slate-700">
          <Notes />
        </div>

        <div className="bg-slate-800">
          <Notebooks />
        </div>

        <div className="bg-slate-900">
          <Projects />
        </div>
      </div>

      <div className="w-full bg-slate-950 h-[100px] items-center">
        <div className="flex flex-row gap-5 justify-center">
          <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">Add Note Card</button>
          <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">Add Note</button>
          <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">Add Notebook</button>
          <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">Add Project</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
