"use client"
import { useState, useEffect} from 'react'
import PoppedNoteSection from './PoppedNoteSection'

type SidebarProps = {
    sortBy: SortBy
    notesList: PoppedNote[]
}


const Sidebar = ({ sortBy, notesList }: SidebarProps) => {
    const [sortedSections, setSortedSections] = useState<{ header: string, notes: PoppedNote[] }[]>([])

    useEffect(() => {
        const sortedNotes = [...notesList].sort((a, b) => {
            if (sortBy === 'skipCount') {
                return b.skipCount - a.skipCount
            } else if (sortBy === 'dateCreated') {
                return new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
            } else {
                return new Date(b.dateUpdated).getTime() - new Date(a.dateUpdated).getTime()
            }
        }
        )
        const sections = sortedNotes.reduce((acc, note) => {
            const header = note[sortBy]
            const existingSection = acc.find(section => section.header === header)
            if (existingSection) {
                existingSection.notes.push(note)
            } else {
                acc.push({ header: String(header), notes: [note] })
            }
            return acc
        }, [] as { header: string, notes: PoppedNote[] }[])
        setSortedSections(sections)
    }
    , [notesList, sortBy])


  return (
    <div className='p-3'>
      {sortedSections.map((section, index) => (
        <PoppedNoteSection key={index} sectionHeader={section.header} notes={section.notes} />
      ))}
    </div>
  )
}

export default Sidebar