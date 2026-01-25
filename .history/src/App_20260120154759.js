import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight";
function App() {

  const [tasks, setTasks] = useState({
    task: "",
    codeLanguage: "",
  })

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
    </div>
  )
}

export default App;