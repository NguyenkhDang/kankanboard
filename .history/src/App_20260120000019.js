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
      Task:<input type="text"></input>
    </div>
  )
}

export default App;