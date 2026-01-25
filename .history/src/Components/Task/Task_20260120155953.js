import React from 'react'

import { useSortable } from '@dnd-kit/sortable'

export const Task = ({id, title}) => {
  const {attribute, listerners, setNodeRef, transform, transition} = useSortable({id})
  return (
    <div ref={setNodeRef} {...attribute} {...listerners}>
      <input type='checkbox' />
      {title}
    </div>
  )
}
