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
    }
  })

  return(
    <div className="taskSpotLight">
      <div className="todo">
        
      </div>
      <div className="pending">
        
      </div>
      <div className="done">
        
      </div>
    </div>
  )
}

export default TaskSpotLight