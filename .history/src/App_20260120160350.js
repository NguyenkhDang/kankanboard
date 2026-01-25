import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight";
import { closestCorners, DndContext } from "@dnd-kit/core";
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
      <DndContext collisionDetection={closestCorners}>
        <TaskSpotLight task={task} />
      </DndContext>
    </div>
  )
}

export default App;