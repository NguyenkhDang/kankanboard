import React, { useState } from 'react';
import {closestCorners, DndContext, DragEndEvent} from '@dnd-kit/core';
import Column from './Components/column';


function App() {
   const [tasks, setTasks] = useState([
    {
      id: 1, title: "Add test to homepage"
    }
   ])

   function handleDragEnd(event: DragEndEvent){
      const {active, over} = event;

      if (!over) return;

      const taskId = active.id as String;
   }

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