import React from 'react'

import { useSortable } from '@dnd-kit/sortable'
import {CSS} from "@dnd-kit/utilities"
import "./Task.css"
import { useDroppable } from '@dnd-kit/core'

export const Task = ({id, title, codeLanguage, onDelete, Column}) => {
  const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})


  const {setNodeRef: Droppable} = useDroppable({Column})
  const style ={
    transition,
    transform: CSS.Transform.toString(transform)
  }
  const languages = Array.isArray(codeLanguage)
  ? codeLanguage
  : [codeLanguage].filter(Boolean)

  return (
    <div className="task" ref={setNodeRef} {...attributes} {...listeners}style={style}>
      <Droppable id={Droppable}>
      {title}
      <div className="languages">
        {languages.map(lang => (
        <span key={lang} className={`tag ${lang}`}>{lang}</span>
      ))}
      </div>
      <button
        className="deleteBtn"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation()
          onDelete(id)
         }}
        >
          ❌
      </button>
      </Droppable>
    </div>
  )
}
