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
      <button onClick={(e) => setTasks({...tasks, codeLanguage: e.current.value})}>HTML</button>
      <button>CSS</button>
      <button>JAVASCRIPT</button>
      <button>REACT</button>
    </div>
  )
}

export default App;