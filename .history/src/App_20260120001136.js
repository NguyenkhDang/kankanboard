import { useState } from "react"
import "./App.css"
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
    </div>
  )
}

export default App;