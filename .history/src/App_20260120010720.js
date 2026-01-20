import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight";
function App() {

  const [tasks, setTasks] = useState({
    task: "",
    codeLanguage: "",
    status: ""
  })

  return (
    <div className='App'>
      Task:<input type="text" onChange={(e) => setTasks({...tasks, task: e.target.value})}></input>
      {tasks.task}
      {tasks.codeLanguage}
      <button onClick={(e) => setTasks({...tasks, codeLanguage: "html"})}>
        HTML
      </button>
      <button onClick={(e) => setTasks({...tasks, codeLanguage: "css"})}>
        CSS
      </button>
      <button onClick={(e) => setTasks({...tasks, codeLanguage: "javascript"})}>JAVASCRIPT</button>
      <button onClick={(e) => setTasks({...tasks, codeLanguage: "react"})}>REACT</button>

      <TaskSpotLight task={tasks.task} codeLanguage={tasks.codeLanguage} status={tasks.status}/>
    </div>
  )
}

export default App;