import { useEffect, useState } from "react"

function TaskSpotLight({ task, codeLanguage, status }){

  const [todo, setTodo] = useState([])
  const [pending, setPending] = useState([])
  const [done, setDone] = useState([])

  useEffect((e) =>{
    switch(status){
      case "todo":
        setTodo({
          task: e.task,
          codeLanguage: e.codeLanguage,
          status: e.status
        })
        break;
      case "pending":
        setPending({
          task: e.task,
          codeLanguage: e.codeLanguage,
          status: e.status
        })
        break;
      case "done":
        setDone({
          task: e.task,
          codeLanguage: e.codeLanguage,
          status: e.status
        })
      break;
      default:
        setTodo({
          task: e.task,
          codeLanguage: e.codeLanguage,
          status: e.status
        })
        break;
    }
  }, [status])

  return(
    <div className="taskSpotLight">
      <div className="todo">
        {todo}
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