import React from 'react'

export const Task = ({id, title}) => {
  return (
    <div>
      <input type='checkbox' />
      {title}
    </div>
  )
}
