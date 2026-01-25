import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight";
import { closestCorners, DndContext, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import Input from "./Components/Input/Input.js"
function App() {

  // const [tasks, setTasks] = useState({
  //   task: "",
  //   codeLanguage: "",
  // })
  const [task, setTask] = useState([
    {id: 1, title: "Add Test 1"},
    {id: 2, title: "Add Test 2"},
    {id: 3, title: "Add Test 3"}
  ])

  const addTask = title => {
    setTask(task => [...task], {id: task.length + 1, title})
  }

  const getTaskPos = id => task.findIndex(task => task.id === id)
  const handleDragEnd = event =>{
    const {active, over} = event
    if(active.id === over.id) return;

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
      {/* Task:<input type="text" onChange={(e) => setTasks({...tasks, task: e.target.value})}></input>
      <button onClick={() => setTasks({...tasks, codeLanguage: "html"})}>
        HTML
      </button>
      <button onClick={() => setTasks({...tasks, codeLanguage: "css"})}>
        CSS
      </button>
      <button onClick={() => setTasks({...tasks, codeLanguage: "javascript"})}>JAVASCRIPT</button>
      <button onClick={() => setTasks({...tasks, codeLanguage: "react"})}>REACT</button>

      <TaskSpotLight task={tasks.task} codeLanguage={tasks.codeLanguage} /> */}
      <h1>My Task</h1>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}collisionDetection={closestCorners}>
        <Input onSubmit={addTask} />
        <TaskSpotLight task={task} />
      </DndContext>
    </div>
  )
}

export default App;