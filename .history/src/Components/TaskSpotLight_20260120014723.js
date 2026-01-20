import { useEffect, useState } from "react"

function TaskSpotLight({ task, codeLanguage, status }){

  const [todo, setTodo] = useState([])
  const [pending, setPending] = useState([])
  const [done, setDone] = useState([])

  useEffect(() =>{
        setTodo({
          task,
          codeLanguage,
          status
        })
}, [status])

  return(
    <div className="taskSpotLight">
      <div className="todo">
        {todo.task}
        {todo.codeLanguage}
        {todo.status}
        {task}
      </div>
      <div className="pending">
      </div>
      <div className="done">
      </div>
    </div>
  )
}

export default TaskSpotLight