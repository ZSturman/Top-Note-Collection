"use client"

const Header = () => {
  return (
    <div className="bg-slate-700 w-full p-10">
    <div className="flex flex-row gap-5 justify-center">
      <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">
        Add Note Card
      </button>
      <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">
        Add Note
      </button>
      <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">
        Add Notebook
      </button>
      <button className="bg-slate-100 rounded-md text-slate-900 p-2 m-2">
        Add Project
      </button>
    </div>
  </div>
  )
}

export default Header