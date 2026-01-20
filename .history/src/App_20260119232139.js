import React, { useState } from 'react';
import {closestCorners, DndContext} from '@dnd-kit/core';
import Column from './Components/column';


function App() {
   const [tasks, setTasks] = useState([
    {
      id: 1, title: "Add test to homepage"
    }
   ])

  return (
    <div className='App'>
      <h1>My Tasks </h1>
      <DndContext collisionDetection={closestCorners}>
        <Column tasks={tasks} />
      </DndContext>
    </div>
  )
}

export default App;