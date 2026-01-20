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
      </div>
      <div className="pending">
        {pending}
      </div>
      <div className="done">
        {done}
      </div>
    </div>
  )
}

export default TaskSpotLight