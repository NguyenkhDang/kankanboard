import { useEffect, useState } from "react"

function TaskSpotLight({ task, codeLanguage }){

  const [todo, setTodo] = useState({
    task: "",
    codeLanguage: ""
  })


  useEffect(() =>{
        setTodo({
          task,
          codeLanguage,
        })
}, [task, codeLanguage])

  return(
    <div className="taskSpotLight">
      <div className="todo">
        {todo.task}
        {todo.codeLanguage}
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