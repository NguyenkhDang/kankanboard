import React from 'react'

import { useSortable } from '@dnd-kit/sortable'
import {CSS} from "@dnd-kit/utilities"
import "../Task/Task.css"

export const Pending = ({id, title, codeLanguage, onDelete}) => {
  const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})
  
    const style ={
      transition,
      transform: CSS.Transform.toString(transform)
    }
    const languages = Array.isArray(codeLanguage)
    ? codeLanguage
    : [codeLanguage].filter(Boolean)
  
    return (
      <div className="task" ref={setNodeRef} {...attributes} style={style}>
        <span className="drag-handle" {...listeners}>☰</span>
        {title}
        <div className="languages">
          {languages.map(lang => (
          <span key={lang} className={`tag ${lang}`}>{lang}</span>
        ))}
        <button onClick={() => onDelete(id)}>❌</button>
        </div>
      </div>
    )
}
