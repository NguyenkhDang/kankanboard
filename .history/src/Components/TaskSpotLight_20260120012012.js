import { useState } from "react"

function TaskSpotLight({ task, codeLanguage, status }){

  const [todo, setTodo] = useState([])
  const [pending, setPending] = useState([])
  const [done, setDone] = useState([])

  return(
    <div className="taskSpotLight">
      {task}
      {codeLanguage}
      {status}
    </div>
  )
}

export default TaskSpotLight