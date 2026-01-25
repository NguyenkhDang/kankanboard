import React from 'react'

import { useSortable } from '@dnd-kit/sortable'

export const Task = ({id, title}) => {
  const {attribute, listerners, setNodeRef, transform, transition} = useSortable({id})

  const style ={}
  return (
    <div ref={setNodeRef} {...attribute} {...listerners} style={style}>
      <input type='checkbox' />
      {title}
    </div>
  )
}
