import React from 'react'
import { PiSortDescendingBold } from 'react-icons/pi'

type FilterAndSortProps = {
    postitsLength: number
}

const FilterAndSort: React.FC<FilterAndSortProps> = ({postitsLength}) => {


  return (
    <div className="flex flex-row gap-5 px-2 pb-2 items-center justify-between">
    <h1 className="font-semibold">
      <b>{postitsLength}</b> results
    </h1>

    <div className="flex flex-row gap-1">
      <button>
        <PiSortDescendingBold />
      </button>
      <button className="uppercase text-sm bg-slate-800 text-slate-100 px-2 py-1 rounded-sm">
        Relevant
      </button>
      <button className="uppercase text-sm bg-slate-500 text-slate-100 px-2 py-1 rounded-sm">
        Recent
      </button> 
    </div>
  </div>
  )
}

export default FilterAndSort