import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight/TaskSpotLight";
import { closestCorners, DndContext, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import AddTask from "./Components/AddTask/AddTask"
function App() {


  const [task, setTask] = useState([
    {id: 1, title: "Add Test 1", codeLanguage: ["HTML"], status: "todo"},
    {id: 2, title: "Add Test 2", codeLanguage: ["CSS"], status: "pending"},
    {id: 3, title: "Add Test 3", codeLanguage: ["HTML"], status: "finish"}
  ])

  const addTask = title => {
    setTask(task => [
      ...task, 
      {
        id: task.length + 1,
        title: title.title,
        codeLanguage: title.codeLanguage,
        status: title.status}])
  }

  const handleDeleteTask = (id) =>{
    setTask(prev => prev.filter(task => task.id !== id))
  }

  const getTaskPos = id => task.findIndex(task => task.id === id)

  
  const handleDragEnd = event =>{
    const {active, over} = event
    if(!over || active.id === over.id) return;

    setTask(task => {
      const originalPos = getTaskPos(active.id)
      const newPos = getTaskPos(over.id)

      return arrayMove(task, originalPos, newPos)
    })
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })

  )

  return (
    <div className='App'>
      <h1>My Task</h1>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}collisionDetection={closestCorners}>
        <AddTask onSubmit={ addTask }/>
        <TaskSpotLight task={task} onDeleteTask={handleDeleteTask}/>
      </DndContext>
    </div>
  )
}

export default App;