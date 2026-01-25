import React from 'react'

import { useSortable } from '@dnd-kit/sortable'
import {CSS} from "@dnd-kit/utilities"
import "./Task/Task.css"

export const Task = ({id, title}) => {
  const {attribute, listerners, setNodeRef, transform, transition} = useSortable({id})

  const style ={
    transition,
    transform: CSS.Transform.toString(transform)
  }
  return (
    <div className="task" ref={setNodeRef} {...attribute} {...listerners} style={style}>
      <input type='checkbox' />
      {title}
    </div>
  )
}
