import React from 'react'

const Dashboard = () => {
  return (
    <div className='bg-slate-900 flex flex-row items-center justify-center flex-1 w-full rounded-t-lg'>
        <div className='h-full bg-slate-600 w-[15%]'>
          Hiddable Tags List
          <br />

          Checkboxes
          <br />

          Add Button
           - onClick = showModal
        </div>

        <div className='h-full bg-slate-700 w-[20%]'>
          Postits List
        </div>

        <div className='flex-1 w-full bg-slate-900 h-full text-center'>
          Main Content

          focus == tiptap
          blur = updateContent()
        </div>



    </div>
  )
}

export default Dashboard