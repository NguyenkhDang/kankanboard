import { useState } from "react"

function TaskSpotLight({ task, codeLanguage, status }){

  const [todo, setTodo] = useState([])

  return(
    <div className="taskSpotLight">
      {task}
      {codeLanguage}
      {status}
    </div>
  )
}

export default TaskSpotLight