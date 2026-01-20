import React from 'react';
import {closestCorners, DndContext} from '@dnd-kit/core';


function App() {
  return (
    <div className='App'>
      <h1>My Tasks </h1>
      <DndContext collisionDetection={closestCorners}></DndContext>
    </div>
  )
}

export default App;