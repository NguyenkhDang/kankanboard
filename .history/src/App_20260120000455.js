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
      Task:<input type="text" onChange={(e) => setTasks({...tasks, task: e.currentTarget.value})}></input>
      {tasks.task}
    </div>
  )
}

export default App;