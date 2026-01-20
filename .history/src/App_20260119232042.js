import React from 'react';
import {closestCorners, DndContext} from '@dnd-kit/core';
import Column from './Components/column';


function App() {
  return (
    <div className='App'>
      <h1>My Tasks </h1>
      <DndContext collisionDetection={closestCorners}>
        <Column tasks={tasks}
      </DndContext>
    </div>
  )
}

export default App;